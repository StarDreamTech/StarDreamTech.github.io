import json
import re
from urllib.request import Request, urlopen

ORDERS = {
    "D1001": "运单号 Y7285",
    "D1002": "尚未发货",
}
PARCELS = {
    "Y7285": "已到杭州中转站，尚未派送",
}


def find_order(order_id):
    return ORDERS.get(
        order_id, "查无此订单"
    )


def track(tracking_id):
    return PARCELS.get(
        tracking_id, "查无此运单"
    )


tools = {
    "find_order": find_order,
    "track": track,
}


RULE = (
    "你是物流查询助手。"
    "根据问题和已有查询结果，"
    "选择下一步。\n"
    "每轮输出一个 JSON 对象，"
    "包含 action 和 value。\n"
    "find_order："
    "通过订单号查发货情况。"
    "value 填 D 开头的订单号。\n"
    "track：通过运单号查物流位置。"
    "value 填 Y 开头的运单号。\n"
    "answer：直接回复用户，"
    "value 填中文答复。\n"
    "询问位置时，有运单号就查位置。"
    "未发货或查无记录就如实回答。\n"
    "只用给出的编号。缺少编号，"
    "直接回复并请用户提供编号。"
)

SCHEMA = {
    "type": "object",
    "properties": {
        "action": {
            "type": "string",
            "enum": [*tools, "answer"],
        },
        "value": {"type": "string"},
    },
    "required": ["action", "value"],
}


def ask(messages):
    body = {
        "model": "qwen3:1.7b",
        "messages": messages,
        "format": SCHEMA,
        "stream": False,
        "think": False,
        "options": {"temperature": 0},
    }
    headers = {
        "Content-Type": "application/json"
    }
    req = Request(
        "http://127.0.0.1:11434/api/chat",
        data=json.dumps(body).encode(),
        headers=headers,
    )
    with urlopen(req, timeout=120) as res:
        return json.load(res)["message"]


NO_ID = "请提供有效的订单号或运单号。"
ID = re.compile(
    r"(?<![A-Za-z0-9])"
    r"[DY][0-9]{4}(?![A-Za-z0-9])"
)


def run(question):
    known = set(ID.findall(question))
    messages = [
        dict(role="system", content=RULE),
        dict(role="user", content=question),
    ]
    for _ in range(5):
        msg = ask(messages)
        messages.append(msg)
        step = json.loads(msg["content"])
        name = step["action"]
        value = step["value"]
        if name == "answer":
            return value

        if name not in tools:
            return "未知工具，已停止"
        if value not in known:
            return NO_ID

        result = tools[name](value)
        print(name, value, "→", result)
        known.update(ID.findall(result))
        note = "工具返回：" + result
        messages.append(
            dict(role="user", content=note)
        )
    return "已达 5 轮上限，查询未完成"


if __name__ == "__main__":
    print(run(input("你想查什么？ ")))
