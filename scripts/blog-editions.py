from pathlib import Path
from html import escape
from math import cos, sin, pi
import json
out = Path('blog/media/editions')
out.mkdir(exist_ok=True, parents=True)
topics=json.loads(r'''{"1":["Scrapy","入门与实践"],"2":["Web","自动填写问卷"],"3":["Web","爬虫学习指南"],"4":["Notes","博客图片上传"],"5":["Notes","生活与规划"],"6":["Python","Python 入门"],"7":["Web","学习路线"],"8":["Notes","编码与解码"],"9":["Django","限流模块"],"10":["Notes","杭州工作随笔"],"11":["Notes","需求与收入"],"12":["Notes","音乐与下载"],"13":["Notes","生日随笔"],"14":["Notes","我的职业起点"],"15":["Web","自动化测速"],"16":["Notes","开发记录"],"17":["Notes","开发记录"],"18":["Notes","开发记录"],"19":["Notes","开发记录"],"20":["Notes","开发记录"],"21":["Notes","开发记录"],"22":["Web","问卷示例"],"23":["Web","表单自动化"],"24":["Web","自动化学习路线"],"25":["Web","XPath 语法"],"26":["Web","引流风险"],"27":["Web","项目探索"],"28":["Web","自动化采集"],"29":["Web","专栏导读"],"30":["Web","DrissionPage"],"31":["Web","批量监听"],"32":["Web","数据观察"],"33":["Web","文章归档"],"34":["Notes","春招复盘"],"35":["Web","WebSocket"],"36":["Web","提取表格"],"37":["Web","服务器部署"],"38":["OCR","批量提取字幕"],"39":["OCR","视频转文案"],"40":["OCR","字幕提取器"],"41":["OCR","字幕提取教程"],"42":["OCR","批量提取"],"43":["Notes","开发记录"],"46":["PyQt6","学习笔记"],"47":["PyQt6","专栏导读"],"48":["PyQt6","Hello, PyQt6"],"49":["PyQt6","窗口居中"],"50":["PyQt6","主窗口"],"51":["PyQt6","切换页面"],"52":["PyQt6","顶部菜单"],"53":["PyQt6","工具栏布局"],"54":["PyQt6","侧栏导航"],"55":["PyQt6","多页切换"],"56":["PyQt6","切换控件"],"57":["PyQt6","窗口与框架"],"58":["PyQt6","登录与主页"],"59":["PyQt6","淡入淡出"],"60":["PyQt6","窗口缩放"],"61":["PyQt6","系统托盘"],"62":["PyQt6","模糊与运动"],"63":["PyQt6","拖拽窗口"],"64":["PyQt6","背景切换"],"65":["PyQt6","图标排布"],"66":["PyQt6","打开新页面"],"67":["PyQt6","绘制边框"],"68":["PyQt6","图形场景"],"69":["PyQt6","图片浏览"],"70":["PyQt6","图片缩放"],"71":["PyQt6","场景导出"],"72":["PyQt6","浮点数滑块"],"73":["PyQt6","列表控件"],"74":["PyQt6","切换主题"],"75":["PyQt6","多选列表"],"76":["PyQt6","界面阻塞"],"77":["PyQt6","独立线程"],"78":["PyQt6","抗锯齿"],"79":["PyQt6","QSettings"],"80":["PyQt6","磨砂动态背景"],"81":["Notes","开发记录"],"82":["Pygame","专栏导读"],"83":["Pygame","教程文档"],"84":["Pygame","图标与标题"],"85":["Pygame","模拟降雨"],"86":["Pygame","粒子爆炸"],"87":["Pygame","数字粒子"],"88":["Pygame","帧率显示"],"89":["Pygame","棋盘背景"],"90":["Pygame","运动拖尾"],"91":["Pygame","环形文字"],"92":["Pygame","炫彩小球"],"93":["Django","限流模块"],"94":["Django","ORM 常用方法"],"95":["Django","SimpleUI"],"96":["Django","常用命令"],"97":["Scrapy","Scrapy简介"],"98":["Notes","快速开始-项目实"],"99":["Scrapy","注意事项"],"100":["Notes","开发记录"],"101":["Notes","开发记录"],"102":["Notes","自媒体初探"],"103":["Notes","资源检索入门"],"104":["Notes","资源检索指南"],"105":["Notes","开发记录"],"106":["Web","自动化检测"],"107":["Web","系统设计"],"108":["Web","采集中间系统"],"109":["Web","采集体验优化"],"110":["Web","截图与接口文档"],"111":["Web","行为检测"],"112":["Notes","文本差异对比"],"113":["Web","浏览器管理"],"114":["Scrapy","框架简介"],"115":["Web","数据采集流程"],"116":["Scrapy","第一个项目"],"117":["Python","精简常用命令"],"118":["Notes","开发浏览器插件"],"119":["Web","响应状态码"],"120":["Python","手写限流器"],"121":["Notes","代码质量"],"122":["Web","验证码原理"],"123":["Web","通用爬虫"],"124":["Python","初识 FastAPI"],"125":["Python","pre-commit"],"135":["AI","模型新动态"],"136":["AI","Poki × iPhone"],"137":["AI","常驻智能体"],"138":["AI","fast-anything"],"139":["AI","Antigravity"],"144":["Rust","重写与验收"]}''')
topics['default']=['StarDream','星梦技术博客']
def stars(n):
    return ''.join(f'<circle cx="{(i*137+n*11)%1200}" cy="{(i*i*73+n*31)%630}" r="{i%3+1}" opacity=".{i%5+1}"/>' for i in range(48))
def poly(k,r):
    return ' '.join(f'{r*cos(2*pi*i/k):.1f},{r*sin(2*pi*i/k):.1f}' for i in range(k))
def gear():
    return '<circle r="154" fill="none" stroke="url(#g)" stroke-width="38"/>'+''.join(f'<path transform="rotate({i*15})" d="M-17 -161L-11 -194H11L17 -161Z" fill="#ffb377"/>' for i in range(24))+'<text x="0" y="77" text-anchor="middle" font-size="218" fill="#fff0d5" font-family="Georgia,serif" font-weight="900">R</text><g transform="translate(130 122)"><circle r="63" fill="#113831" stroke="#9bf4c1" stroke-width="6"/><path d="M-28 0l20 22 41-49" stroke="#a4ffcc" fill="none" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/></g>'
def motif(topic,n):
    if topic=='Rust':return gear()
    if topic=='PyQt6' or n in (118,139):
        tabs=''.join(f'<rect x="-129" y="{-47+i*41}" width="57" height="13" rx="6" opacity="{1 if i==n%4 else .35}"/>' for i in range(4))
        return f'<g transform="rotate(-9)"><rect x="-145" y="-159" width="326" height="241" rx="26" fill="url(#g)" opacity=".38"/><rect x="-162" y="-125" width="325" height="255" rx="23" stroke="url(#g)" stroke-width="6" fill="#141e38"/><path d="M-162-80H163 M-46-80V130" stroke="#d4f1ff" stroke-opacity=".35" stroke-width="3"/><circle cx="-128" cy="-103" r="7"/><circle cx="-103" cy="-103" r="7" opacity=".6"/><circle cx="-78" cy="-103" r="7" opacity=".35"/>{tabs}<rect x="-22" y="-51" width="159" height="70" rx="12" fill="url(#g)"/><path d="M-17 53h123m-123 29h80" stroke-width="12" stroke="white" stroke-linecap="round" opacity=".65"/><path d="M93 53l102 71-49 5-24 45Z" stroke="#13213e" fill="white" stroke-width="5" stroke-linejoin="round"/></g>'
    if n==136:
        return '<g transform="rotate(14)"><rect x="-113" y="-205" width="226" height="410" rx="47" stroke="url(#g)" stroke-width="9" fill="#12233f"/><rect x="-36" y="-180" width="72" height="16" rx="8"/><circle r="80" fill="url(#g)"/><path d="M0-64Q5-6 61 0Q4 5 0 68Q-5 5-61 0Q-5-5 0-64" fill="white"/><path d="M-36 178H36" stroke="white" stroke-linecap="round" stroke-width="6"/></g>'
    if topic=="AI" or n in (119,120):
        return ''.join(f'<ellipse rx="207" ry="78" fill="none" stroke="url(#g)" stroke-width="6" transform="rotate({a+n%20})"/>' for a in (0,60,120))+'<circle r="57" fill="url(#g)"/><circle cx="187" cy="-55" r="17"/><path d="M0-40Q6-7 40 0Q6 4 0 40Q-4 5-40 0Q-4-5 0-40" fill="white"/>'
    if topic in ('Web','Scrapy'):
        return '<g fill="none" stroke="url(#g)" stroke-width="5"><circle r="171"/><ellipse rx="86" ry="171"/><ellipse rx="171" ry="72"/><path d="M0-171V171M-171 0H171"/></g><circle cx="66" cy="-67" r="20"/><circle cx="-79" cy="62" r="14"/><path d="M74 54l132 82-64 10-24 57Z" fill="#f7ffff" stroke="#163141" stroke-width="6"/>'
    if topic=="Pygame":
        return ''.join(f'<rect x="{x*36-162}" y="{y*36-120}" width="31" height="31" rx="4" fill="url(#g)"/>' for y,row in enumerate(["001000100","000101000","001111100","011010110","111111111","101111101","101000101","000101000"]) for x,v in enumerate(row) if v=='1')
    if topic in ('OCR','Django','Python'):
        return '<g stroke="url(#g)" stroke-linecap="round" stroke-linejoin="round" fill="none" stroke-width="25"><path d="M-85-90L-185 0l100 90M85-90L185 0l-100 90M36-148L-36 148"/></g>'
    return '<g transform="rotate(-12)"><path d="M-134-134Q-134-160-108-160H56L137-80V140Q137 165 111 165H-108Q-134 165-134 140Z" fill="url(#g)"/><path d="M55-160V-81H137" fill="white" opacity=".6"/><path d="M-78-31H66M-78 22H76M-78 75H16" stroke="#182746" stroke-width="15" stroke-linecap="round"/><path d="M120 0Q132 90 215 97Q132 107 120 198Q108 107 25 97Q108 88 120 0Z" fill="#fff5cc"/></g>'
colors=[('#131738','#7a54ee','#d9c2ff'),('#062d32','#18bda9','#b1ffed'),('#0a1b39','#297fe6','#8fe8ff'),('#291731','#d34599','#ffcccd'),('#231937','#6261ff','#82ebfa'),('#2b1920','#f17449','#ffdc8a')]
for key,(topic,label) in topics.items():
    n=int(key) if key!='default' else 0
    bg,accent,glint=colors[5 if topic=='Rust' else (n*5+n//8)%6]
    units=sum(.59 if ord(c)<128 else 1 for c in label)
    font=min(99,int(614/units))
    mark=motif(topic,n)
    svg=f"""<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<title>{escape(topic+' · '+label)}</title>
<defs><linearGradient id="g" x2=".82" y2="1"><stop stop-color="{glint}"/><stop offset="1" stop-color="{accent}"/></linearGradient>
<radialGradient id="wash"><stop stop-color="{accent}" stop-opacity=".54"/><stop offset="1" stop-color="{accent}" stop-opacity="0"/></radialGradient>
<pattern id="grid" width="63" height="63" patternUnits="userSpaceOnUse"><path d="M63 0H0V63" stroke="{glint}" stroke-opacity=".09" stroke-width="2" fill="none"/></pattern></defs>
<rect width="1200" height="630" fill="{bg}"/><ellipse cx="932" cy="307" rx="567" ry="573" fill="url(#wash)"/><rect width="1200" height="630" fill="url(#grid)"/>
<g fill="{glint}">{stars(n)}</g><g transform="translate(912 313)" fill="{glint}"><g fill="none" stroke="{glint}" opacity=".25"><circle r="238"/><circle r="255" stroke-dasharray="2 10" stroke-width="4"/><circle r="347"/></g>{mark}</g>
<g font-family="system-ui,PingFang SC,Microsoft YaHei,sans-serif" fill="white">
<path d="M94 68Q98 91 122 96Q98 100 94 124Q90 100 66 96Q90 91 94 68" fill="{glint}"/><text x="139" y="107" font-weight="600" font-size="31" letter-spacing="4">星梦技术博客</text>
<text x="71" y="283" font-size="58" font-weight="650" fill="{glint}">{escape(topic)}</text>
<text x="66" y="403" font-size="{font}" font-weight="800" letter-spacing="-2">{escape(label)}</text>
<path d="M74 520h82" stroke="{glint}" stroke-width="6" stroke-linecap="round"/><text x="182" y="530" font-size="24" letter-spacing="3" fill="{glint}">STARDREAM  /  {n:03d}</text></g></svg>"""
    (out/(key+'.svg')).write_text(svg+'\n')
