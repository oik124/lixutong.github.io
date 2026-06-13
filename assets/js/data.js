// ==================== 课程数据 ====================
const COURSES = [
  {
    id: 'python-basics',
    title: 'Python 基础入门',
    icon: '🐍',
    description: '从零开始学习 Python，掌握变量、数据类型、控制流、函数等核心概念，为数据分析打下坚实基础。',
    tags: ['基础', '语法'],
    difficulty: 'beginner',
    duration: '约 8 小时',
    lessons: 12,
    breadcrumb: '精品课程',
    prerequisites: '无',
    content: `
      <h2>课程简介</h2>
      <p>本课程专为零基础学员设计，通过大量实例帮助你快速掌握 Python 编程基础。</p>
      
      <h3>你将学到</h3>
      <ul>
        <li>Python 变量与基本数据类型（数字、字符串、列表、字典）</li>
        <li>条件语句与循环控制</li>
        <li>函数定义与参数传递</li>
        <li>文件读写操作</li>
        <li>异常处理机制</li>
      </ul>

      <h3>适用人群</h3>
      <ul>
        <li>想要学习编程的零基础学员</li>
        <li>希望转向数据分析的其他领域从业者</li>
        <li>对 Python 感兴趣的爱好者</li>
      </ul>
    `,
    editor: {
      title: '📝 代码练习 1 - 基本操作',
      code: `# 练习1: 定义变量并进行基本运算
name = "数据分析"
age = 1
pi = 3.14159

print(f"欢迎来到 {name} 课程！")
print(f"我们已经走过了 {age} 年")
print(f"圆周率 π 的值约为 {pi}")

# 练习2: 列表操作
numbers = [1, 2, 3, 4, 5]
print(f"\\n数字列表: {numbers}")
print(f"列表求和: {sum(numbers)}")
print(f"列表最大值: {max(numbers)}")

# 练习3: 字典操作
student = {
    "name": "小明",
    "age": 20,
    "scores": [85, 90, 95]
}
print(f"\\n学生信息: {student['name']}, 年龄: {student['age']}")
print(f"平均成绩: {sum(student['scores']) / len(student['scores']):.1f}")

# 练习4: 自定义函数
def greet(name):
    return f"Hello, {name}!"

print(f"\\n{greet('同学')}")
print(f"{greet('Python')}")
`
    }
  },
  {
    id: 'numpy',
    title: 'NumPy 数值计算',
    icon: '🔢',
    description: '学习 NumPy 数组操作，掌握高效的数值计算方法，是数据分析和机器学习的必备工具。',
    tags: ['数值计算', '数组'],
    difficulty: 'beginner',
    duration: '约 6 小时',
    lessons: 10,
    breadcrumb: '精品课程',
    prerequisites: 'Python 基础',
    content: `
      <h2>课程简介</h2>
      <p>NumPy（Numerical Python）是 Python 科学计算的基础包，提供了高效的多维数组对象。</p>
      
      <h3>你将学到</h3>
      <ul>
        <li>ndarray 数组的创建与基本操作</li>
        <li>数组的索引、切片与布尔索引</li>
        <li>数组的数学运算与统计函数</li>
        <li>广播机制与矩阵运算</li>
        <li>随机数生成与线性代数</li>
      </ul>

      <h3>为什么选择 NumPy？</h3>
      <ul>
        <li>高性能：比 Python 原生列表快 10-100 倍</li>
        <li>内存高效：连续内存存储</li>
        <li>功能丰富：内置大量数学函数</li>
        <li>生态广泛：Pandas、SciPy、Scikit-learn 的基础</li>
      </ul>
    `,
    editor: {
      title: '📝 代码练习 - NumPy 基础',
      code: `import numpy as np

# 创建数组
arr1 = np.array([1, 2, 3, 4, 5])
arr2 = np.array([[1, 2, 3], [4, 5, 6]])

print("一维数组:", arr1)
print("二维数组:\\n", arr2)
print("数组形状:", arr2.shape)
print("数组类型:", arr2.dtype)

# 数组运算
print("\\narr1 + 10:", arr1 + 10)
print("arr1 * 2:", arr1 * 2)
print("arr1 的平均值:", np.mean(arr1))
print("arr1 的标准差:", np.std(arr1))

# 统计函数
data = np.random.randn(100)
print(f"\\n随机数据统计:")
print(f"最小值: {np.min(data):.4f}")
print(f"最大值: {np.max(data):.4f}")
print(f"均值: {np.mean(data):.4f}")
print(f"中位数: {np.median(data):.4f}")

# 矩阵运算
m1 = np.array([[1, 2], [3, 4]])
m2 = np.array([[5, 6], [7, 8]])
print(f"\\n矩阵乘法:\\n{np.dot(m1, m2)}")
`
    }
  },
  {
    id: 'pandas',
    title: 'Pandas 数据处理',
    icon: '📊',
    description: '掌握 Pandas 的 Series 和 DataFrame，学会数据清洗、处理、转换和分析的核心技能。',
    tags: ['数据处理', 'DataFrame'],
    difficulty: 'intermediate',
    duration: '约 10 小时',
    lessons: 15,
    breadcrumb: '精品课程',
    prerequisites: 'NumPy 基础',
    content: `
      <h2>课程简介</h2>
      <p>Pandas 是 Python 中最强大的数据处理库，提供了灵活的数据结构和数据分析工具。</p>
      
      <h3>你将学到</h3>
      <ul>
        <li>Series 和 DataFrame 数据结构</li>
        <li>数据的读取与保存（CSV、Excel、JSON）</li>
        <li>数据清洗：缺失值处理、重复值删除</li>
        <li>数据筛选、排序、分组聚合</li>
        <li>数据合并、连接与透视表</li>
        <li>时间序列数据处理</li>
      </ul>

      <h3>Pandas 的优势</h3>
      <ul>
        <li>类似 Excel 的表格操作</li>
        <li>强大的缺失数据处理能力</li>
        <li>灵活的分组与聚合功能</li>
        <li>支持多种数据格式读写</li>
      </ul>
    `,
    editor: {
      title: '📝 代码练习 - Pandas 基础',
      code: `import pandas as pd
import numpy as np

# 创建 DataFrame
data = {
    '姓名': ['张三', '李四', '王五', '赵六', '钱七'],
    '年龄': [25, 30, 28, 35, 22],
    '城市': ['北京', '上海', '广州', '深圳', '北京'],
    '薪资': [10000, 15000, 12000, 20000, 8000],
    '部门': ['技术', '销售', '技术', '技术', '销售']
}

df = pd.DataFrame(data)
print("员工数据表:")
print(df)

# 基本统计
print("\\n基本统计信息:")
print(df.describe())

# 筛选数据
print("\\n年龄大于 25 的员工:")
print(df[df['年龄'] > 25])

# 分组聚合
print("\\n按部门分组统计:")
print(df.groupby('部门')['薪资'].agg(['mean', 'max', 'min', 'count']))

# 排序
print("\\n按薪资降序排列:")
print(df.sort_values('薪资', ascending=False))

# 添加新列
df['薪资等级'] = pd.cut(df['薪资'], bins=[0, 10000, 15000, float('inf')], labels=['低', '中', '高'])
print("\\n添加薪资等级列:")
print(df)
`
    }
  },
  {
    id: 'matplotlib',
    title: 'Matplotlib & Seaborn 可视化',
    icon: '📈',
    description: '学会使用 Matplotlib 和 Seaborn 创建专业的数据可视化图表，让数据说话。',
    tags: ['可视化', '图表'],
    difficulty: 'intermediate',
    duration: '约 8 小时',
    lessons: 12,
    breadcrumb: '精品课程',
    prerequisites: 'Pandas 基础',
    content: `
      <h2>课程简介</h2>
      <p>数据可视化是数据分析的重要环节，能够直观展示数据的内在规律和趋势。</p>
      
      <h3>你将学到</h3>
      <ul>
        <li>Matplotlib 基础绘图（折线图、柱状图、散点图）</li>
        <li>图表美化与样式定制</li>
        <li>Seaborn 统计图表（热力图、箱线图、分布图）</li>
        <li>多图组合与子图布局</li>
        <li>中文显示与图例注释</li>
      </ul>
    `,
    editor: {
      title: '📝 代码练习 - 数据可视化',
      code: `import matplotlib.pyplot as plt
import numpy as np
import pandas as pd

# 设置中文字体
plt.rcParams['font.sans-serif'] = ['DejaVu Sans']
plt.rcParams['axes.unicode_minus'] = False

# 生成示例数据
x = np.linspace(0, 10, 100)
y1 = np.sin(x)
y2 = np.cos(x)

# 折线图
fig, axes = plt.subplots(2, 2, figsize=(12, 8))

axes[0, 0].plot(x, y1, label='sin(x)', color='blue')
axes[0, 0].plot(x, y2, label='cos(x)', color='red')
axes[0, 0].set_title('三角函数图')
axes[0, 0].legend()
axes[0, 0].grid(True, alpha=0.3)

# 柱状图
categories = ['产品A', '产品B', '产品C', '产品D']
values = [23, 45, 38, 52]
axes[0, 1].bar(categories, values, color=['#4CAF50', '#2196F3', '#FF9800', '#f44336'])
axes[0, 1].set_title('产品销量对比')

# 散点图
np.random.seed(42)
x_scatter = np.random.randn(100)
y_scatter = np.random.randn(100)
colors = np.random.rand(100)
axes[1, 0].scatter(x_scatter, y_scatter, c=colors, cmap='viridis', alpha=0.7)
axes[1, 0].set_title('散点图')

# 饼图
sizes = [30, 25, 20, 15, 10]
labels = ['A', 'B', 'C', 'D', 'E']
axes[1, 1].pie(sizes, labels=labels, autopct='%1.1f%%', startangle=90)
axes[1, 1].set_title('市场份额')

plt.tight_layout()
plt.savefig('/tmp/visualization_demo.png', dpi=100, bbox_inches='tight')
print("图表已保存！")
print(f"\\n示例数据: x 范围: [{x.min():.1f} 到 {x.max():.1f}")
print(f"产品销量总计: {sum(values)}")
`
    }
  },
  {
    id: 'data-analysis',
    title: '实战数据分析项目',
    icon: '🔬',
    description: '综合运用所学知识，完成一个完整的数据分析项目，从数据获取到报告输出。',
    tags: ['综合', '项目'],
    difficulty: 'advanced',
    duration: '约 12 小时',
    lessons: 8,
    breadcrumb: '精品课程',
    prerequisites: 'NumPy、Pandas、Matplotlib',
    content: `
      <h2>课程简介</h2>
      <p>通过真实案例学习完整的数据分析流程，培养解决实际问题的能力。</p>
      
      <h3>你将学到</h3>
      <ul>
        <li>数据分析的完整流程与方法论</li>
        <li>数据清洗与预处理技巧</li>
        <li>探索性数据分析（EDA）</li>
        <li>数据可视化与报告生成</li>
        <li>商业洞察与结论总结</li>
      </ul>

      <h3>数据分析流程</h3>
      <ol>
        <li><strong>明确问题</strong>：理解业务需求，定义分析目标</li>
        <li><strong>数据收集</strong>：获取相关数据</li>
        <li><strong>数据清洗</strong>：处理缺失值、异常值、重复数据</li>
        <li><strong>探索分析</strong>：描述统计、相关性分析</li>
        <li><strong>建模分析</strong>：根据需求选择合适方法</li>
        <li><strong>结果呈现</strong>：可视化与业务报告</li>
      </ol>
    `,
    editor: {
      title: '📝 代码练习 - 销售数据分析',
      code: `import pandas as pd
import numpy as np

# 创建模拟销售数据
np.random.seed(42)
months = ['1月', '2月', '3月', '4月', '5月', '6月']
regions = ['华北', '华东', '华南', '华西']

data = []
for month in months:
    for region in regions:
        sales = np.random.randint(5000, 20000)
        profit = sales * np.random.uniform(0.1, 0.3)
        data.append({'月份': month, '地区': region, '销售额': sales, '利润': profit})

df = pd.DataFrame(data)

print("销售数据表:")
print(df.head(10))

# 数据分析
print("\\n===== 数据分析结果 =====")

# 1. 总体统计
total_sales = df['销售额'].sum()
total_profit = df['利润'].sum()
print(f"\\n总销售额: {total_sales:,} 元")
print(f"总利润: {total_profit:,.0f} 元")
print(f"平均利润率: {total_profit/total_sales*100:.1f}%")

# 2. 按月份分析
monthly = df.groupby('月份')[['销售额', '利润']].sum()
print("\\n按月份统计:")
print(monthly)

# 3. 按地区分析
regional = df.groupby('地区')[['销售额', '利润']].sum().sort_values('销售额', ascending=False)
print("\\n按地区统计（按销售额排序）:")
print(regional)

# 4. 找出最佳月份
best_month = df.groupby('月份')['销售额'].sum().idxmax()
best_month_sales = df.groupby('月份')['销售额'].sum().max()
print(f"\\n销售最佳月份: {best_month}，销售额: {best_month_sales:,} 元")

# 5. 利润率分析
df['利润率'] = df['利润'] / df['销售额'] * 100
print(f"\\n最高利润率记录:")
print(df.loc[df['利润率'].idxmax()])
`
    }
  }
];

// ==================== 项目数据 ====================
const PROJECTS = [
  {
    id: 'project-sales',
    title: '电商销售数据分析',
    icon: '🛒',
    description: '分析一家电商平台的销售数据，找出热销商品、识别销售趋势、优化库存策略。',
    tags: ['电商', '销售分析'],
    difficulty: 'beginner',
    duration: '约 4 小时',
    breadcrumb: '实战项目',
    objectives: ['掌握数据清洗方法', '学会时间序列分析', '掌握分组聚合操作', '生成可视化报告'],
    content: `
      <h2>项目背景</h2>
      <p>某电商平台积累了大量销售数据，需要通过数据分析优化运营策略。</p>
      
      <h3>分析目标</h3>
      <ul>
        <li>分析销售趋势和季节性变化</li>
        <li>识别热销商品和滞销商品</li>
        <li>分析不同地区的销售差异</li>
        <li>提供库存优化建议</li>
      </ul>

      <h3>数据集字段</h3>
      <ul>
        <li>订单日期、订单编号</li>
        <li>商品名称、商品类别</li>
        <li>销售数量、销售金额</li>
        <li>销售地区、客户信息</li>
      </ul>
    `,
    editor: {
      title: '📝 项目实战 - 销售数据分析',
      code: `import pandas as pd
import numpy as np
from datetime import datetime

# 创建模拟数据
np.random.seed(123)
dates = pd.date_range('2024-01-01', periods=180, freq='D')
products = ['手机', '电脑', '耳机', '平板', '手表']
regions = ['北京', '上海', '广州', '深圳', '成都']

sales_data = []
for date in dates:
    for product in products:
        for region in regions:
            quantity = np.random.randint(1, 20)
            price_dict = {'手机': 3999, '电脑': 5999, '耳机': 299, '平板': 2599, '手表': 1299}[product]
            amount = quantity * price_dict * (0.8 + np.random.random() * 0.4)
            sales_data.append({
                '日期': date,
                '商品': product,
                '地区': region,
                '数量': quantity,
                '金额': round(amount, 2)
            })

df = pd.DataFrame(sales_data)

print("===== 电商销售数据分析 =====")
print(f"\\n数据总行数: {len(df)}")
print(f"日期范围: {df['日期'].min().strftime('%Y-%m-%d')} 至 {df['日期'].max().strftime('%Y-%m-%d')}")

# 1. 总体统计
print("\\n【总体统计】")
total_amount = df['金额'].sum()
total_quantity = df['数量'].sum()
print(f"总销售额: {total_amount:,.0f} 元")
print(f"总销售数量: {total_quantity:,} 件")
print(f"客单价: {total_amount / total_quantity:,.0f} 元")

# 2. 按商品分析
print("\\n【按商品分析】")
product_analysis = df.groupby('商品').agg({
    '金额': 'sum',
    '数量': 'sum'
}).sort_values('金额', ascending=False).round(0)
print(product_analysis)

# 3. 按地区分析
print("\\n【按地区分析】")
region_analysis = df.groupby('地区')['金额'].sum().sort_values(ascending=False)
print(region_analysis.round(0))

# 4. 月度趋势
print("\\n【月度销售趋势】")
df['月份'] = df['日期'].dt.to_period('M')
monthly = df.groupby('月份')['金额'].sum()
print(monthly.round(0))

# 5. TOP5 销售日
print("\\n【销售 TOP5 日期】")
top_days = df.groupby('日期')['金额'].sum().sort_values(ascending=False).head()
print(top_days.round(0))

# 6. 利润率模拟分析
avg_sales = df.groupby('日期')['金额'].sum().mean()
print(f"\\n日均销售额: {avg_sales:,.0f} 元")
`
    }
  },
  {
    id: 'project-stock',
    title: '股票数据分析',
    icon: '📉',
    description: '使用 Python 分析股票数据，计算技术指标、识别价格趋势。',
    tags: ['金融', '股票'],
    difficulty: 'intermediate',
    duration: '约 5 小时',
    breadcrumb: '实战项目',
    objectives: ['学会时间序列处理', '掌握移动平均计算', '理解技术指标含义', '生成投资分析报告'],
    content: `
      <h2>项目背景</h2>
      <p>股票市场数据丰富，通过数据分析可以帮助理解市场规律。</p>
      
      <h3>分析内容</h3>
      <ul>
        <li>股票价格趋势分析</li>
        <li>移动平均线（MA）计算</li>
        <li>相对强弱指数（RSI）</li>
        <li>布林带指标</li>
        <li>成交量分析</li>
      </ul>
    `,
    editor: {
      title: '📝 项目实战 - 股票数据分析',
      code: `import pandas as pd
import numpy as np

# 创建模拟股票数据
np.random.seed(42)
dates = pd.date_range('2024-01-01', periods=252, freq='B')
prices = np.cumsum(np.random.randn(252) * 2 + 100

df = pd.DataFrame({
    '日期': dates,
    '收盘价': prices,
    '成交量': np.random.randint(1000000, 5000000, 252)
})

df['开盘价'] = df['收盘价'] + np.random.randn(252) * 0.5
df['最高价'] = df[['收盘价', '开盘价']].max(axis=1) + np.abs(np.random.randn(252))
df['最低价'] = df[['收盘价', '开盘价']].min(axis=1) - np.abs(np.random.randn(252))

print("===== 股票数据分析 =====")
print(f"数据行数: {len(df)} 天")
print(f"\\n前 5 行数据:")
print(df.head().round(2))

# 1. 基础统计
print("\\n【基础统计】")
print(f"初始价格: {df['收盘价'].iloc[0]:.2f}")
print(f"最终价格: {df['收盘价'].iloc[-1]:.2f}")
print(f"最高价: {df['最高价'].max():.2f}")
print(f"最低价: {df['最低价'].min():.2f}")
print(f"总收益率: {(df['收盘价'].iloc[-1] / df['收盘价'].iloc[0] * 100 - 100:.2f}%")

# 2. 计算移动平均线
df['MA5'] = df['收盘价'].rolling(5).mean()
df['MA20'] = df['收盘价'].rolling(20).mean()
df['MA60'] = df['收盘价'].rolling(60).mean()

print("\\n【移动平均线 (最后 最近日期)】")
print(df[['日期', '收盘价', 'MA5', 'MA20', 'MA60']].tail(10).round(2))

# 3. 计算日收益率
df['日收益率'] = df['收盘价'].pct_change() * 100

print("\\n【收益率统计】")
print(f"平均日收益率: {df['日收益率'].mean():.4f}%")
print(f"日收益率标准差: {df['日收益率'].std():.4f}%")
print(f"最大单日涨幅: {df['日收益率'].max():.2f}%")
print(f"最大单日跌幅: {df['日收益率'].min():.2f}%")

# 4. 计算 RSI
delta = df['收盘价'].diff()
gain = (delta.where(delta > 0, 0)).rolling(14).mean()
loss = (-delta.where(delta < 0, 0)).rolling(14).mean()
rs = gain / loss
df['RSI'] = 100 - (100 / (1 + rs))

print("\\n【RSI 指标 (最近 5 天)】")
print(df[['日期', '收盘价', 'RSI']].tail(5).round(2))

# 5. 成交量分析
print("\\n【成交量分析】")
avg_volume = df['成交量'].mean()
print(f"平均成交量: {avg_volume:,.0f}")
print(f"最高成交量: {df['成交量'].max():,.0f}")
print(f"最低成交量: {df['成交量'].min():,.0f}")

# 6. 布林带
df['BB中轨'] = df['收盘价'].rolling(20).mean()
df['BB标准差'] = df['收盘价'].rolling(20).std()
df['BB上轨'] = df['BB中轨'] + (df['BB标准差'] * 2)
df['BB下轨'] = df['BB中轨'] - (df['BB标准差'] * 2)

print("\\n【布林带 (最后一天)】")
last = df.iloc[-1]
print(f"收盘价: {last['收盘价']:.2f}")
print(f"上轨: {last['BB上轨']:.2f}")
print(f"中轨: {last['BB中轨']:.2f}")
print(f"下轨: {last['BB下轨']:.2f}")
`
    }
  },
  {
    id: 'project-weather',
    title: '气象数据可视化',
    icon: '🌤️',
    description: '分析历史天气数据，制作精美的天气可视化图表。',
    tags: ['可视化', '天气'],
    difficulty: 'beginner',
    duration: '约 3 小时',
    breadcrumb: '实战项目',
    objectives: ['掌握数据可视化技巧', '学会多图组合布局', '理解时间序列可视化'],
    content: `
      <h2>项目背景</h2>
      <p>通过对历史天气数据的分析和可视化，观察气候变化趋势。</p>
      
      <h3>分析内容</h3>
      <ul>
        <li>温度趋势分析</li>
        <li>降水量统计</li>
        <li>季节性变化</li>
        <li>极端天气事件</li>
      </ul>
    `,
    editor: {
      title: '📝 项目实战 - 天气数据分析',
      code: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

# 创建模拟天气数据
np.random.seed(100)
dates = pd.date_range('2023-01-01', periods=365)

base_temp = 15 + 15 * np.sin(np.linspace(0, 2*np.pi, 365))
temp_high = base_temp + np.random.randn(365) * 3 + 5
temp_low = base_temp + np.random.randn(365) * 3 - 5
humidity = 60 + 20 * np.sin(np.linspace(np.pi, 3*np.pi, 365)) + np.random.randn(365) * 5
rainfall = np.maximum(0, np.random.exponential(2, 365))
wind_speed = 5 + np.random.randn(365) * 3

df = pd.DataFrame({
    '日期': dates,
    '最高温度': temp_high.round(1),
    '最低温度': temp_low.round(1),
    '湿度': humidity.clip(0, 100).round(1),
    '降水量(mm)': rainfall.round(1),
    '风速(m/s)': wind_speed.clip(0, 20).round(1))
})

df['平均温度'] = ((df['最高温度'] + df['最低温度']) / 2).round(1)

print("===== 天气数据分析 =====")
print(f"\\n数据行数: {len(df)} 天")
print(f"日期范围: {df['日期'].min().strftime('%Y-%m-%d')} 至 {df['日期'].max().strftime('%Y-%m-%d')}")
print(f"\\n前 5 行数据:")
print(df.head())

# 1. 温度统计
print("\\n【温度统计】")
print(f"年平均温度: {df['平均温度'].mean():.1f}°C")
print(f"历史最高温度: {df['最高温度'].max():.1f}°C")
print(f"历史最低温度: {df['最低温度'].min():.1f}°C")

# 2. 按月份统计
df['月份'] = df['日期'].dt.month
monthly = df.groupby('月份').agg({
    '最高温度': 'mean',
    '最低温度': 'mean',
    '降水量(mm)': 'sum',
    '湿度': 'mean'
}).round(1)

print("\\n【月度统计】")
print(monthly)

# 3. 降水分析
print("\\n【降水分析】")
rainy_days = len(df[df['降水量(mm)'] > 0])
print(f"降雨天数: {rainy_days} 天")
print(f"降雨概率: {rainy_days / len(df) * 100:.1f}%")
print(f"年总降水量: {df['降水量(mm)'].sum():.0f} mm")
print(f"降雨日平均降水量: {df[df['降水量(mm)'] > 0]['降水量(mm)'].mean():.1f} mm")

# 4. 季节分析
def get_season(month):
    if month in [3, 4, 5]: return '春季'
    elif month in [6, 7, 8]: return '夏季'
    elif month in [9, 10, 11]: return '秋季'
    else: return '冬季'

df['季节'] = df['月份'].apply(get_season)
seasonal = df.groupby('季节').agg({
    '平均温度': ['mean', 'max', 'min'],
    '降水量(mm)': 'sum'
}).round(1)

print("\\n【季节统计】")
print(seasonal)

# 5. 极端天气
print("\\n【极端天气记录】")
print(f"最热的一天:")
print(df.loc[df['最高温度'].idxmax()][['日期', '最高温度', '最低温度']])
print(f"\\n最冷的一天:")
print(df.loc[df['最低温度'].idxmin()][['日期', '最高温度', '最低温度']])
print(f"\\n降水最多的一天:")
print(df.loc[df['降水量(mm)'].idxmax()][['日期', '降水量(mm)']])
`
    }
  },
  {
    id: 'project-customer',
    title: '客户分群分析',
    icon: '👥',
    description: '使用 RFM 模型对客户进行分群分析，识别高价值客户。',
    tags: ['客户分析', '分群'],
    difficulty: 'intermediate',
    duration: '约 4 小时',
    breadcrumb: '实战项目',
    objectives: ['理解 RFM 模型', '掌握客户分群方法', '学会业务分析思维'],
    content: `
      <h2>项目背景</h2>
      <p>RFM 模型是客户价值分析的经典方法，帮助识别不同价值的客户群体。</p>
      
      <h3>RFM 指标</h3>
      <ul>
        <li><strong>R (Recency)</strong>：最近一次消费距今的时间</li>
        <li><strong>F (Frequency)</strong>：消费频率</li>
        <li><strong>M (Monetary)</strong>：消费金额</li>
      </ul>
    `,
    editor: {
      title: '📝 项目实战 - 客户分群分析',
      code: `import pandas as pd
import numpy as np
from datetime import datetime, timedelta

# 创建模拟客户数据
np.random.seed(456)
n_customers = 500

customers = []
for i in range(1, n_customers + 1):
    customer_id = f'C{i:04d}'
    frequency = np.random.randint(1, 50)
    monetary = np.random.randint(100, 50000)
    days_ago = np.random.randint(1, 365)
    last_purchase = datetime(2024, 12, 31) - timedelta(days=days_ago)
    total_orders = frequency
    avg_order_value = monetary / frequency if frequency > 0 else 0
    
    customers.append({
        '客户ID': customer_id,
        '最近消费天数': days_ago,
        '消费频率': frequency,
        '消费总金额': monetary,
        '平均订单金额': round(avg_order_value, 2),
        '最后消费日期': last_purchase.strftime('%Y-%m-%d')
    })

df = pd.DataFrame(customers)

print("===== 客户分群分析 =====")
print(f"客户总数: {len(df)}")
print(f"\\n前 10 位客户数据:")
print(df.head(10))

# 1. RFM 评分
def r_score(x):
    if x <= 30: return 5
    elif x <= 60: return 4
    elif x <= 90: return 3
    elif x <= 180: return 2
    else: return 1

def f_score(x, p25, p50, p75):
    if x >= p75: return 5
    elif x >= p50: return 4
    elif x >= p25: return 3
    elif x > 1: return 2
    else: return 1

def m_score(x, p25, p50, p75):
    if x >= p75: return 5
    elif x >= p50: return 4
    elif x >= p25: return 3
    elif x > 500: return 2
    else: return 1

f_p25, f_p50, f_p75 = df['消费频率'].quantile([0.25, 0.5, 0.75])
m_p25, m_p50, m_p75 = df['消费总金额'].quantile([0.25, 0.5, 0.75])

df['R评分'] = df['最近消费天数'].apply(r_score)
df['F评分'] = df['消费频率'].apply(lambda x: f_score(x, f_p25, f_p50, f_p75))
df['M评分'] = df['消费总金额'].apply(lambda x: m_score(x, m_p25, m_p50, m_p75))
df['RFM总分'] = df['R评分'] + df['F评分'] + df['M评分']

print("\\n【RFM 评分统计】")
print(df[['R评分', 'F评分', 'M评分', 'RFM总分']].describe().round(2))

# 2. 客户分群
def segment_customer(row):
    r, f, m = row['R评分'], row['F评分'], row['M评分']
    total = r + f + m
    
    if r >= 4 and f >= 4 and m >= 4:
        return '重要价值客户'
    elif r >= 4 and f <= 2 and m >= 4:
        return '重要发展客户'
    elif r <= 2 and f >= 4 and m >= 4:
        return '重要挽留客户'
    elif r <= 2 and f <= 2 and m <= 2:
        return '流失客户'
    elif total >= 12:
        return '一般价值客户'
    elif total <= 6:
        return '低价值客户'
    else:
        return '一般保持客户'

df['客户分群'] = df.apply(segment_customer, axis=1)

print("\\n【客户分群统计】")
segment_counts = df['客户分群'].value_counts()
for segment, count in segment_counts.items():
    avg_m = df[df['客户分群'] == segment]['消费总金额'].mean()
    print(f"{segment}: {count} 位客户，平均消费: {avg_m:,.0f} 元")

# 3. TOP10 高价值客户
print("\\n【TOP10 高价值客户】")
top_customers = df.nlargest(10, '消费总金额')
print(top_customers[['客户ID', '消费频率', '消费总金额', 'RFM总分', '客户分群']])

# 4. 业务洞察
print("\\n【业务洞察】")
print(f"客户平均消费金额: {df['消费总金额'].mean():,.0f} 元")
print(f"客户平均消费频率: {df['消费频率'].mean():.1f} 次")
print(f"30天内活跃客户: {len(df[df['最近消费天数'] <= 30])} 位")
print(f"90天以上未活跃客户: {len(df[df['最近消费天数'] > 90])} 位")
`
    }
  },
  {
    id: 'project-text',
    title: '文本数据分析',
    icon: '📝',
    description: '分析文本数据，进行词频统计和情感分析。',
    tags: ['文本分析', 'NLP'],
    difficulty: 'advanced',
    duration: '约 6 小时',
    breadcrumb: '实战项目',
    objectives: ['掌握文本预处理', '学会词频分析方法', '理解情感分析原理'],
    content: `
      <h2>项目背景</h2>
      <p>文本数据是互联网时代最常见的数据形式之一，通过文本分析可以挖掘大量有价值信息。</p>
      
      <h3>分析内容</h3>
      <ul>
        <li>文本预处理（分词、去停用词）</li>
        <li>词频统计与词云</li>
        <li>关键词提取</li>
        <li>情感分析</li>
      </ul>
    `,
    editor: {
      title: '📝 项目实战 - 文本数据分析',
      code: `import re
from collections import Counter

# 示例文本数据（产品评论文本）
reviews = [
    "这款产品非常好用，操作简单，功能齐全，推荐购买！",
    "质量很好，包装精美，物流也很快，非常满意。",
    "外观漂亮，但价格稍贵，不过性价比还是不错的。",
    "用了几天才来评价，确实很好用，赞一个！",
    "一般般吧，和描述有些差距，不过还能用。",
    "不推荐购买，质量太差了，客服态度也不好。",
    "非常满意，五星好评，下次还会再来购买的。",
    "东西不错，就是发货有点慢，其他都还好。",
    "和预期不太一样，希望能改进产品质量。",
    "这款产品真的太棒了，推荐给朋友们。",
    "价格合理，质量可靠，值得购买。",
    "收到货非常失望，完全不值这个价格。",
    "用起来很顺手，设计也很人性化。",
    "整体还可以，就是有些小瑕疵。",
    "超出预期，非常棒的购物体验！",
    "朋友推荐来的，果然没有让我失望。",
    "颜色和图片有些出入，但不影响使用。",
    "客服很耐心，解答了我所有的问题。",
    "物流太慢了，等了一周才到。",
    "非常好用，已经推荐给同事了。",
    "产品做工精细，质量很好。",
    "包装很简陋，不过东西不错。",
    "性价比很高，值得推荐。",
    "还没使用，不过看起来不错。",
    "已经是第二次购买了，一如既往的好。"
]

print("===== 文本数据分析 =====")
print(f"评论总数: {len(reviews)} 条")

# 1. 基础统计
total_chars = sum(len(r) for r in reviews)
avg_length = total_chars / len(reviews)
print(f"\\n总字符数: {total_chars}")
print(f"平均每条评论长度: {avg_length:.1f} 个字符")

# 2. 词频分析（简单中文分词 - 按字符和常见词）
# 定义积极词汇和消极词汇
positive_words = ['好', '棒', '满意', '推荐', '不错', '赞', '喜欢', '优秀', '超', '精', '值']
negative_words = ['差', '失望', '不推荐', '慢', '问题', '瑕疵', '简陋', '贵']

# 统计词频
all_text = ''.join(reviews)

positive_count = sum(all_text.count(word) for word in positive_words)
negative_count = sum(all_text.count(word) for word in negative_words)

print(f"\\n【情感词汇统计】")
print(f"积极词汇出现次数: {positive_count}")
print(f"消极词汇出现次数: {negative_count}")

# 计算简单情感分数
sentiment_score = (positive_count - negative_count) / (positive_count + negative_count)
print(f"综合情感评分: {sentiment_score:.3f} (1.0 为最积极，-1.0 为最消极)")

# 3. 关键词统计
keywords = ['产品', '质量', '价格', '物流', '客服', '推荐', '购买', '满意']
print(f"\\n【关键词统计】")
for keyword in keywords:
    count = sum(keyword in review for review in reviews)
    print(f"{keyword}: {count} 次 ({count/len(reviews)*100:.0f}%)")

# 4. 单条评论情感分析
print(f"\\n【单条评论情感分析示例】")
for i, review in enumerate(reviews[:5], 1):
    pos = sum(review.count(w) for w in positive_words)
    neg = sum(review.count(w) for w in negative_words)
    score = (pos - neg) / max(pos + neg, 1)
    sentiment = "积极" if score > 0 else ("消极" if score < 0 else "中性")
    print(f"{i}. [{sentiment}] {review[:20]}... (分数: {score:.2f})")

# 5. 整体总结
print(f"\\n【整体分析总结】")
if sentiment_score > 0.3:
    print("整体评价: 客户满意度较高，产品口碑良好")
elif sentiment_score > 0:
    print("整体评价: 客户评价中性偏积极，有改进空间")
else:
    print("整体评价: 需要重点关注客户反馈和产品优化")

print(f"推荐率: {sum('推荐' in r for r in reviews) / len(reviews) * 100:.0f}%")
print(f"满意率: {sum('满意' in r for r in reviews) / len(reviews) * 100:.0f}%")
`
    }
  },
  {
    id: 'project-abtest',
    title: 'A/B 测试分析',
    icon: '🧪',
    description: '学习 A/B 测试的设计与分析方法，用数据驱动决策。',
    tags: ['统计', 'A/B测试'],
    difficulty: 'advanced',
    duration: '约 5 小时',
    breadcrumb: '实战项目',
    objectives: ['理解假设检验', '掌握 A/B 测试流程', '学会统计显著性判断'],
    content: `
      <h2>项目背景</h2>
      <p>A/B 测试是互联网产品优化的重要方法，通过对比实验找到最优方案。</p>
      
      <h3>学习内容</h3>
      <ul>
        <li>实验设计与样本量计算</li>
        <li>指标选择与数据收集</li>
        <li>统计显著性检验</li>
        <li>结果解读与决策</li>
      </ul>
    `,
    editor: {
      title: '📝 项目实战 - A/B 测试分析',
      code: `import numpy as np
import pandas as pd

# 创建模拟 A/B 测试数据
np.random.seed(789)

# A 组（对照组）: 旧版本页面
group_a_users = 10000
group_a_conversion = 0.12  # 12% 转化率
group_a_revenue_per_user = 45.5

# B 组（实验组）: 新版本页面
group_b_users = 10000
group_b_conversion = 0.15  # 15% 转化率
group_b_revenue_per_user = 52.3

# 生成数据
data_a = pd.DataFrame({
    '组': 'A',
    '用户ID': range(group_a_users),
    '是否转化': np.random.binomial(1, group_a_conversion, group_a_users),
    '消费金额': np.where(
        np.random.binomial(1, group_a_conversion, group_a_users) == 1,
        np.random.exponential(group_a_revenue_per_user, group_a_users),
        0
    )
})

data_b = pd.DataFrame({
    '组': 'B',
    '用户ID': range(group_b_users),
    '是否转化': np.random.binomial(1, group_b_conversion, group_b_users),
    '消费金额': np.where(
        np.random.binomial(1, group_b_conversion, group_b_users) == 1,
        np.random.exponential(group_b_revenue_per_user, group_b_users),
        0
    )
})

df = pd.concat([data_a, data_b], ignore_index=True)

print("===== A/B 测试分析 =====")
print(f"总样本量: {len(df)}")
print(f"A 组用户: {len(data_a)}")
print(f"B 组用户: {len(data_b)}")

# 1. 描述统计
print("\\n【描述统计】")
stats = df.groupby('组').agg({
    '用户ID': 'count',
    '是否转化': ['sum', 'mean'],
    '消费金额': ['sum', 'mean']
}).round(4)
print(stats)

# 2. 转化率分析
conv_a = data_a['是否转化'].mean()
conv_b = data_b['是否转化'].mean()
conv_diff = conv_b - conv_a
conv_lift = (conv_b - conv_a) / conv_a * 100

print(f"\\n【转化率分析】")
print(f"A 组转化率: {conv_a * 100:.2f}%")
print(f"B 组转化率: {conv_b * 100:.2f}%")
print(f"绝对提升: {conv_diff * 100:.2f} 个百分点")
print(f"相对提升: {conv_lift:.2f}%")

# 3. 收入分析
revenue_a = data_a['消费金额'].sum()
revenue_b = data_b['消费金额'].sum()
arpu_a = revenue_a / len(data_a)
arpu_b = revenue_b / len(data_b)

print(f"\\n【收入分析】")
print(f"A 组总收入: {revenue_a:,.0f} 元")
print(f"B 组总收入: {revenue_b:,.0f} 元")
print(f"A 组 ARPU: {arpu_a:.2f} 元")
print(f"B 组 ARPU: {arpu_b:.2f} 元")
print(f"收入提升: {(revenue_b - revenue_a):,.0f} 元")

# 4. 统计显著性检验（使用简单的 bootstrap 方法）
def bootstrap_test(data_a, data_b, n_bootstrap=1000):
    boot_diffs = []
    for _ in range(n_bootstrap):
        sample_a = np.random.choice(data_a, size=len(data_a), replace=True)
        sample_b = np.random.choice(data_b, size=len(data_b), replace=True)
        diff = sample_b.mean() - sample_a.mean()
        boot_diffs.append(diff)
    return np.array(boot_diffs)

conv_diffs = bootstrap_test(
    data_a['是否转化'].values,
    data_b['是否转化'].values,
    500
)

p_value = np.mean(conv_diffs <= 0)
confidence_interval = np.percentile(conv_diffs, [2.5, 97.5])

print(f"\\n【统计显著性检验】")
print(f"P 值: {p_value:.4f}")
print(f"95% 置信区间: [{confidence_interval[0]:.4f}, {confidence_interval[1]:.4f}]")

if p_value < 0.05:
    print("结论: 差异显著 (p < 0.05)，B 组表现更好")
else:
    print("结论: 差异不显著，需要更多样本")

# 5. 业务建议
print(f"\\n【业务建议】")
if conv_lift > 5 and p_value < 0.05:
    print(f"✓ 推荐全面推广 B 版本")
    print(f"✓ 预计提升转化率: {conv_lift:.1f}%")
    print(f"✓ 预计增加收入: {(revenue_b - revenue_a):,.0f} 元")
elif conv_lift > 0:
    print(f"△ B 版本表现更好，但需要更多测试验证")
    print(f"△ 建议继续收集数据")
else:
    print(f"✗ A 版本表现相当或更好")
    print(f"✗ 需要重新评估改动方案")
`
    }
  },
  {
    id: 'project-movie',
    title: '电影数据分析',
    icon: '🎬',
    description: '分析电影数据，挖掘电影评分、票房等有趣的规律。',
    tags: ['娱乐', '数据分析'],
    difficulty: 'intermediate',
    duration: '约 4 小时',
    breadcrumb: '实战项目',
    objectives: ['学会多维度分析', '掌握数据透视', '理解数据关联'],
    content: `
      <h2>项目背景</h2>
      <p>通过分析电影数据，可以发现观众偏好、票房规律等有趣洞察。</p>
    `,
    editor: {
      title: '📝 项目实战 - 电影数据分析',
      code: `import pandas as pd
import numpy as np

# 创建模拟电影数据
np.random.seed(2024)
genres = ['动作', '喜剧', '剧情', '科幻', '爱情', '恐怖', '动画', '悬疑']
years = range(2015, 2025)
titles = [f'电影{i}' for i in range(1, 101)]

movies = []
for i, title in enumerate(titles):
    movies.append({
        '电影名称': title,
        '上映年份': np.random.choice(list(years)),
        '类型': np.random.choice(genres),
        '评分': round(np.random.uniform(5.0, 9.5),
        '时长(分钟)': np.random.randint(80, 180),
        '票房(万元)': round(np.random.lognormal(10, 1.5) / 10),
        '导演': f'导演{np.random.randint(1, 21)}',
        '主演数量': np.random.randint(2, 8),
        '国家': np.random.choice(['美国', '中国', '日本', '韩国', '英国'])
    })

df = pd.DataFrame(movies)

print("===== 电影数据分析 =====")
print(f"电影总数: {len(df)} 部")
print(f"\\n前 10 部电影数据:")
print(df.head(10))

# 1. 评分分析
print(f"\\n【评分分析】")
print(f"平均评分: {df['评分'].mean():.1f} / 10")
print(f"最高评分: {df['评分'].max():.1f}")
print(f"最低评分: {df['评分'].min():.1f}")
print(f"评分标准差: {df['评分'].std():.2f}")

# 2. 按类型分析
print(f"\\n【按类型统计】")
by_genre = df.groupby('类型').agg({
    '电影名称': 'count',
    '评分': 'mean',
    '票房(万元)': ['sum', 'mean']
}).round(2).sort_values(('电影名称', 'count'), ascending=False)
print(by_genre)

# 3. 高评分电影
print(f"\\n【TOP10 高分电影】")
top_rated = df.nlargest(10, '评分')
print(top_rated[['电影名称', '类型', '评分', '票房(万元)']])

# 4. 票房分析
print(f"\\n【票房分析】")
print(f"总票房: {df['票房(万元)'].sum():,.0f} 万元")
print(f"平均票房: {df['票房(万元)'].mean():,.0f} 万元")
print(f"最高票房电影:")
print(df.loc[df['票房(万元)'].idxmax()])

# 5. 按年份分析
print(f"\\n【按年份统计】")
by_year = df.groupby('上映年份').agg({
    '电影名称': 'count',
    '评分': 'mean',
    '票房(万元)': 'sum'
}).round(2)
print(by_year)

# 6. 按国家分析
print(f"\\n【按国家统计】")
by_country = df.groupby('国家').agg({
    '电影名称': 'count',
    '评分': 'mean',
    '票房(万元)': 'mean'
}).round(2).sort_values(('票房(万元)', 'mean'), ascending=False)
print(by_country)

# 7. 评分与票房的关系
print(f"\\n【评分与票房关系】")
high_rated = df[df['评分'] >= 8.0]
low_rated = df[df['评分'] < 7.0]
print(f"高分电影 (≥8.0): {len(high_rated)} 部，平均票房: {high_rated['票房(万元)'].mean():,.0f} 万元")
print(f"低分电影 (<7.0): {len(low_rated)} 部，平均票房: {low_rated['票房(万元)'].mean():,.0f} 万元")

correlation = df['评分'].corr(df['票房(万元)'])
print(f"\\n评分与票房的相关系数: {correlation:.3f}")
if correlation > 0.3:
    print("→ 评分与票房呈正相关关系")
elif correlation < -0.3:
    print("→ 评分与票房呈负相关关系")
else:
    print("→ 评分与票房关系不明显")

# 8. 热门导演
print(f"\\n【导演作品数量 TOP5】")
top_directors = df['导演'].value_counts().head(5)
print(top_directors)
`
    }
  },
  {
    id: 'project-sports',
    title: '体育赛事数据分析',
    icon: '⚽',
    description: '分析体育比赛数据，发现比赛规律和球员表现。',
    tags: ['体育', '数据挖掘'],
    difficulty: 'intermediate',
    duration: '约 4 小时',
    breadcrumb: '实战项目',
    objectives: ['学会体育数据指标分析', '掌握球员表现评估方法'],
    content: `
      <h2>项目背景</h2>
      <p>体育数据充满魅力，通过数据分析可以发现比赛规律和球员表现特征。</p>
    `,
    editor: {
      title: '📝 项目实战 - 体育数据分析',
      code: `import pandas as pd
import numpy as np

# 创建模拟足球比赛数据
np.random.seed(1010)
teams = ['球队A', '球队B', '球队C', '球队D', '球队E',
         '球队F', '球队G', '球队H', '球队I', '球队J']
rounds = 18

matches = []
match_id = 1

for round_num in range(1, rounds + 1):
    for i in range(0, len(teams), 2):
        home_team = teams[i]
        away_team = teams[i + 1]
        home_goals = np.random.poisson(1.5)
        away_goals = np.random.poisson(1.2)
        home_shots = np.random.randint(8, 25)
        away_shots = np.random.randint(6, 22)
        possession = np.random.uniform(35, 65)
        
        if home_goals > away_goals:
            result = '主胜'
        elif home_goals < away_goals:
            result = '客胜'
        else:
            result = '平局'
        
        matches.append({
            '比赛ID': f'M{match_id:03d}',
            '轮次': round_num,
            '主队': home_team,
            '客队': away_team,
            '主队进球': home_goals,
            '客队进球': away_goals,
            '比分': f'{home_goals}:{away_goals}',
            '结果': result,
            '主队射门': home_shots,
            '客队射门': away_shots,
            '主队控球率(%)': round(possession, 1),
            '客队控球率(%)': round(100 - possession, 1)
        })
        match_id += 1

df = pd.DataFrame(matches)

print("===== 体育赛事数据分析 =====")
print(f"比赛总数: {len(df)} 场")
print(f"\\n前 10 场比赛数据:")
print(df.head(10))

# 1. 比赛结果分布
print(f"\\n【比赛结果分布】")
result_dist = df['结果'].value_counts()
print(result_dist)
print(f"主场胜率: {result_dist.get('主胜', 0) / len(df) * 100:.1f}%")

# 2. 进球统计
print(f"\\n【进球统计】")
print(f"总进球数: {df['主队进球'].sum() + df['客队进球'].sum()}")
print(f"场均进球: {(df['主队进球'].sum() + df['客队进球'].sum()) / len(df):.2f}")
print(f"主队场均进球: {df['主队进球'].mean():.2f}")
print(f"客队场均进球: {df['客队进球'].mean():.2f}")

# 3. 球队积分榜
print(f"\\n【球队积分榜】")
team_stats = {}
for team in teams:
    home_games = df[df['主队'] == team]
    away_games = df[df['客队'] == team]
    
    total_games = len(home_games) + len(away_games)
    wins = len(home_games[home_games['结果'] == '主胜']) + len(away_games[away_games['结果'] == '客胜'])
    draws = len(home_games[home_games['结果'] == '平局']) + len(away_games[away_games['结果'] == '平局'])
    losses = total_games - wins - draws
    
    goals_for = home_games['主队进球'].sum() + away_games['客队进球'].sum()
    goals_against = home_games['客队进球'].sum() + away_games['主队进球'].sum()
    
    points = wins * 3 + draws
    
    team_stats[team] = {
        '球队': team,
        '场次': total_games,
        '胜场': wins,
        '平局': draws,
        '负场': losses,
        '积分': points,
        '进球': goals_for,
        '失球': goals_against,
        '净胜球': goals_for - goals_against
    }

standings = pd.DataFrame(list(team_stats.values())).sort_values('积分', ascending=False)
standings.index = range(1, len(standings) + 1)
print(standings.to_string(index=False))

# 4. 主客场表现
print(f"\\n【主客场表现对比】")
home_goals = df['主队进球'].mean()
away_goals = df['客队进球'].mean()
print(f"主队场均进球: {home_goals:.2f}")
print(f"客队场均进球: {away_goals:.2f}")
print(f"主场优势: 进球差: {home_goals - away_goals:.2f}")

# 5. 射门效率
print(f"\\n【射门效率】")
df['主队射门效率'] = df['主队进球'] / df['主队射门'] * 100
df['客队射门效率'] = df['客队进球'] / df['客队射门'] * 100
print(f"主队平均射门效率: {df['主队射门效率'].mean():.1f}%")
print(f"客队平均射门效率: {df['客队射门效率'].mean():.1f}%")

# 6. 控球率分析
print(f"\\n【控球率分析】")
print(f"平均主队控球率: {df['主队控球率(%)'].mean():.1f}%")
high_pos = df[df['主队控球率(%)'] >= 55]
low_pos = df[df['主队控球率(%)'] < 45]
print(f"控球率高的主队胜率: {len(high_pos[high_pos['结果'] == '主胜') / len(high_pos) * 100:.1f}% (样本 {len(high_pos)} 场)")
print(f"控球率低的主队胜率: {len(low_pos[low_pos['结果'] == '主胜') / len(low_pos) * 100:.1f}% (样本 {len(low_pos)} 场)")
`
    }
  },
  {
    id: 'project-visual',
    title: '可视化大屏项目',
    icon: '📺',
    description: '创建数据可视化大屏，展示关键业务指标。',
    tags: ['可视化', 'Dashboard'],
    difficulty: 'advanced',
    duration: '约 8 小时',
    breadcrumb: '实战项目',
    objectives: ['掌握 Dashboard 设计', '学会交互式可视化'],
    content: `
      <h2>项目背景</h2>
      <p>数据大屏是企业数据展示的重要形式，通过可视化呈现关键业务指标。</p>
    `,
    editor: {
      title: '📝 项目实战 - 数据大屏设计',
      code: `import pandas as pd
import numpy as np

# 创建业务数据
np.random.seed(5555)
dates = pd.date_range('2024-01-01', periods=30, freq='D')
categories = ['电子产品', '服装鞋帽', '食品饮料', '家居用品', '图书音像']
regions = ['华东', '华南', '华北', '西南', '西北']

# 生成销售数据
sales_data = []
for date in dates:
    for category in categories:
        for region in regions:
            sales_data.append({
                '日期': date,
                '类别': category,
                '地区': region,
                '销售额': np.random.randint(5000, 50000),
                '订单数': np.random.randint(50, 500),
                '客单价': np.random.uniform(100, 1000)
            })

df = pd.DataFrame(sales_data)

print("===== 数据可视化大屏 =====")
print(f"数据时间范围: {df['日期'].min().strftime('%Y-%m-%d')} ~ {df['日期'].max().strftime('%Y-%m-%d')}")
print(f"数据总记录数: {len(df)} 条")

# 1. 核心指标 (KPI)
print("\\n" + "=" * 50)
print("【核心业务指标 KPI】")
print("=" * 50)

total_sales = df['销售额'].sum()
total_orders = df['订单数'].sum()
avg_order_value = df['销售额'].sum() / df['订单数'].sum()
daily_avg = df.groupby('日期')['销售额'].sum().mean()

print(f"总销售额: {total_sales:,.0f} 元")
print(f"总订单数: {total_orders:,} 单")
print(f"平均客单价: {avg_order_value:,.0f} 元")
print(f"日均销售额: {daily_avg:,.0f} 元")

# 2. 按类别分析
print("\\n" + "=" * 50)
print("【按商品类别分析】")
print("=" * 50)
by_category = df.groupby('类别').agg({
    '销售额': 'sum',
    '订单数': 'sum'
}).sort_values('销售额', ascending=False)
by_category['占比(%)'] = (by_category['销售额'] / total_sales * 100).round(1)
by_category['客单价'] = (by_category['销售额'] / by_category['订单数']).round(0)
print(by_category)

# 3. 按地区分析
print("\\n" + "=" * 50)
print("【按地区分析】")
print("=" * 50)
by_region = df.groupby('地区').agg({
    '销售额': 'sum',
    '订单数': 'sum'
}).sort_values('销售额', ascending=False)
by_region['占比(%)'] = (by_region['销售额'] / total_sales * 100).round(1)
print(by_region)

# 4. 每日销售趋势
print("\\n" + "=" * 50)
print("【每日销售趋势 TOP5】")
print("=" * 50)
daily = df.groupby('日期')['销售额'].sum().sort_values(ascending=False)
print(daily.head().round(0))

# 5. TOP 增长分析
print("\\n" + "=" * 50)
print("【增长分析】")
print("=" * 50)

# 计算前15天和后15天对比
first_half = df[df['日期'].dt.day <= 15]['销售额'].sum()
second_half = df[df['日期'].dt.day > 15]['销售额'].sum()

print(f"前半月销售额: {first_half:,.0f} 元")
print(f"后半月销售额: {second_half:,.0f} 元")
print(f"环比增长率: {(second_half - first_half) / first_half * 100:.1f}%")

# 6. 业务洞察
print("\\n" + "=" * 50)
print("【业务洞察摘要】")
print("=" * 50)

top_category = by_category.index[0]
top_region = by_region.index[0]
print(f"• 最畅销商品类别: {top_category} (占比 {by_category.iloc[0]['占比(%)']}%)")
print(f"• 销售最好地区: {top_region} (占比 {by_region.iloc[0]['占比(%)']}%)")
print(f"• 销售峰值日: {daily.index[0].strftime('%Y-%m-%d')}")

# 7. 预警指标
print(f"• 需要关注的低销售类别: {by_category.index[-1]}")
print(f"• 需要关注的低销售地区: {by_region.index[-1]}")
print(f"• 整体趋势: {'上升' if second_half > first_half else '下降'}")
`
    }
  },
  {
    id: 'project-health',
    title: '健康数据分析',
    icon: '💪',
    description: '分析健康数据，发现健康趋势与规律。',
    tags: ['健康', '数据分析'],
    difficulty: 'intermediate',
    duration: '约 4 小时',
    breadcrumb: '实战项目',
    objectives: ['掌握健康数据指标', '学会数据分析在健康领域应用'],
    content: `
      <h2>项目背景</h2>
      <p>健康数据是个人和公共卫生的重要数据来源，通过数据分析可以发现健康规律。</p>
    `,
    editor: {
      title: '📝 项目实战 - 健康数据分析',
      code: `import pandas as pd
import numpy as np

# 创建模拟健康数据
np.random.seed(8888)
n_patients = 200

patients = []
for i in range(1, n_patients + 1):
    age = np.random.randint(18, 80)
    gender = np.random.choice(['男', '女'])
    
    # 基于年龄和性别的基础健康指标
    base_bp_systolic = 110 + (age - 30) * 0.3 + np.random.randn() * 10
    base_bp_diastolic = 70 + (age - 30) * 0.2 + np.random.randn() * 8
    base_heart_rate = 70 + np.random.randn() * 10
    base_bmi = 22 + np.random.randn() * 4
    base_glucose = 90 + (age - 30) * 0.2 + np.random.randn() * 15
    
    # 添加一些异常值
    if np.random.random() < 0.1:
        base_bp_systolic += 30
        base_bp_diastolic += 15
    
    patients.append({
        '患者ID': f'P{i:04d}',
        '年龄': age,
        '性别': gender,
        '收缩压': max(80, round(base_bp_systolic)),
        '舒张压': max(50, round(base_bp_diastolic)),
        '心率': max(50, round(base_heart_rate)),
        'BMI': round(base_bmi, 1),
        '血糖(mg/dL)': round(base_glucose),
        '吸烟史': np.random.choice(['是', '否'], p=[0.2, 0.8]),
        '运动频率': np.random.choice(['每天', '每周3-5次', '每周1-2次', '很少', '从不'])
    })

df = pd.DataFrame(patients)

print("===== 健康数据分析 =====")
print(f"患者总数: {len(df)} 人")
print(f"\\n前 10 位患者数据:")
print(df.head(10))

# 1. 基础统计
print(f"\\n【基础统计】")
print(df.describe().round(2))

# 2. 血压分析
print(f"\\n【血压分析】")

def bp_category(row):
    if row['收缩压'] >= 140 or row['舒张压'] >= 90:
        return '高血压'
    elif row['收缩压'] >= 120 or row['舒张压'] >= 80:
        return '正常偏高'
    elif row['收缩压'] < 90 or row['舒张压'] < 60:
        return '低血压'
    else:
        return '正常'

df['血压分类'] = df.apply(bp_category, axis=1)
bp_dist = df['血压分类'].value_counts()
print(bp_dist)
for category, count in bp_dist.items():
    print(f"{category}: {count} 人 ({count/len(df)*100:.1f}%)")

# 3. 年龄分组分析
print(f"\\n【按年龄分组分析】")
df['年龄段'] = pd.cut(df['年龄'], bins=[0, 30, 45, 60, 100],
                      labels=['18-30岁', '31-45岁', '46-60岁', '60岁以上'])
age_stats = df.groupby('年龄段').agg({
    '收缩压': 'mean',
    '舒张压': 'mean',
    '心率': 'mean',
    'BMI': 'mean',
    '血糖(mg/dL)': 'mean'
}).round(1)
print(age_stats)

# 4. 性别差异分析
print(f"\\n【按性别分析】")
gender_stats = df.groupby('性别').agg({
    '收缩压': 'mean',
    '舒张压': 'mean',
    '心率': 'mean',
    'BMI': 'mean',
    '血糖(mg/dL)': 'mean',
    '患者ID': 'count'
}).round(2)
print(gender_stats)

# 5. 运动与健康关系
print(f"\\n【运动频率与健康指标】")
exercise_stats = df.groupby('运动频率').agg({
    'BMI': 'mean',
    '收缩压': 'mean',
    '心率': 'mean',
    '患者ID': 'count'
}).round(2)
print(exercise_stats)

# 6. 吸烟影响分析
print(f"\\n【吸烟对健康的影响】")
smoking_stats = df.groupby('吸烟史').agg({
    '收缩压': ['mean', 'std'],
    'BMI': 'mean',
    '血糖(mg/dL)': 'mean'
}).round(2)
print(smoking_stats)

# 7. 异常值检测
print(f"\\n【异常值检测】")
high_bp = df[(df['收缩压'] > 160) | (df['舒张压'] > 100)]
print(f"高血压患者 (>160/100): {len(high_bp)} 人")

high_glucose = df[df['血糖(mg/dL)'] > 126]
print(f"高血糖患者 (>126 mg/dL): {len(high_glucose)} 人")

high_bmi = df[df['BMI'] > 30]
print(f"肥胖患者 (BMI>30): {len(high_bmi)} 人")

# 8. 健康总结
print(f"\\n【健康总结】")
healthy = df[(df['血压分类'] == '正常') & (df['BMI'] < 28) & (df['血糖(mg/dL)'] < 110)]
print(f"各项指标正常人数: {len(healthy)} 人 ({len(healthy)/len(df)*100:.1f}%)")
print(f"需要关注健康问题的人数: {len(df) - len(healthy)} 人")
`
    }
  }
];

// ==================== 题目数据 ====================
const QUIZZES = [
  // 基础 Python 题目 (10 1. Python 基础知识
  { id: 1, question: "在 Python 中，以下哪个是正确的变量命名？", options: ["2variable", "my-variable", "my_variable", "class"], answer: 2, category: "变量与数据类型", category: "Python基础" },
  { id: 2, question: "Python 中，以下代码的输出是什么？\nprint(type([1, 2, 3]))", options: ["<class 'list'>", "<class 'tuple'>", "<class 'dict'>", "<class 'array'>"], answer: 0, category: "Python基础" },
  { id: 3, question: "以下哪个数据类型是不可变的 (immutable)？", options: ["列表 list", "字典 dict", "元组 tuple", "集合 set"], answer: 2, category: "Python基础" },
  { id: 4, question: "Python 中，如何读取文件的推荐方式？", options: ["f = open('file.txt'); f.read()", "with open('file.txt') as f: f.read()", "read('file.txt')", "file.read('file.txt')"], answer: 1, category: "Python基础" },
  { id: 5, question: "列表 [1, 2, 3, 4, 5]，执行 my_list[1:4] 的结果是？", options: ["[1, 2, 3]", "[2, 3, 4]", "[2, 3, 4, 5]", "[1, 2, 3, 4]"], answer: 1, category: "Python基础" },

  // 6-10. NumPy 基础
  { id: 6, question: "NumPy 中，np.array([1, 2, 3]) + 10 的结果是？", options: ["报错", "[1, 2, 3, 10]", "[11, 12, 13]", "[1, 2, 3, 1, 2, 3, 1, 2, 3]"], answer: 2, category: "NumPy" },
  { id: 7, question: "NumPy 数组与 Python 列表的主要区别是什么？", options: ["NumPy 数组更慢", "NumPy 数组支持向量化运算", "Python 列表功能更强", "没有区别"], answer: 1, category: "NumPy" },
  { id: 8, question: "创建一个全零数组应该使用哪个函数？", options: ["np.ones()", "np.zeros()", "np.empty()", "np.full()"], answer: 1, category: "NumPy" },
  { id: 9, question: "np.mean([1, 2, 3, 4, 5]) 的结果是？", options: ["2.5", "3", "3.5", "15"], answer: 1, category: "NumPy" },
  { id: 10, question: "NumPy 中用于生成随机数的模块是？", options: ["np.random", "np.rand", "np.randomize", "np.randn"], answer: 0, category: "NumPy" },

  // 11-20. Pandas 基础
  { id: 11, question: "Pandas 中用于读取 Excel 文件的函数是？", options: ["pd.read_csv()", "pd.read_excel()", "pd.read_file()", "pd.open()"], answer: 1, category: "Pandas" },
  { id: 12, question: "DataFrame 的 shape 属性返回什么？", options: ["行数", "列数", "(行数, 列数)", "数据类型"], answer: 2, category: "Pandas" },
  { id: 13, question: "以下哪个方法用于删除缺失值？", options: ["df.dropna()", "df.fillna()", "df.drop()", "df.clean()"], answer: 0, category: "Pandas" },
  { id: 14, question: "df.groupby('category')['value'].sum() 的作用是？", options: ["求和所有值", "按 category 分组后对 value 求和", "计算平均值", "过滤数据"], answer: 1, category: "Pandas" },
  { id: 15, question: "如何选择 DataFrame 中 'age' 列大于 30 的行？", options: ["df[df['age'] > 30]", "df.age > 30", "df.select('age' > 30)", "df.filter(age > 30)"], answer: 0, category: "Pandas" },
  { id: 16, question: "Pandas 中用于合并两个 DataFrame 的函数是？", options: ["pd.concat()", "pd.merge()", "pd.join()", "以上都是"], answer: 3, category: "Pandas" },
  { id: 17, question: "df.sort_values('column') 默认的排序方式是？", options: ["降序", "升序", "随机", "不排序"], answer: 1, category: "Pandas" },
  { id: 18, question: "Pandas 中处理时间序列数据常用的数据类型是？", options: ["datetime", "Timestamp", "DatetimeIndex", "以上都是"], answer: 3, category: "Pandas" },
  { id: 19, question: "df.describe() 方法会返回什么？", options: ["数据的描述统计量", "数据的前几行", "数据的列名", "数据的类型"], answer: 0, category: "Pandas" },
  { id: 20, question: "如何将 DataFrame 保存为 CSV 文件？", options: ["df.to_csv('file.csv')", "df.save_csv()", "pd.save(df, 'file.csv')", "df.export('file.csv')"], answer: 0, category: "Pandas" },

  // 21-30. 数据可视化
  { id: 21, question: "Matplotlib 中创建折线图的函数是？", options: ["plt.bar()", "plt.plot()", "plt.scatter()", "plt.line()"], answer: 1, category: "数据可视化" },
  { id: 22, question: "用于显示图表的函数是？", options: ["plt.show()", "plt.display()", "plt.view()", "plt.print()"], answer: 0, category: "数据可视化" },
  { id: 23, question: "以下哪个库专门用于统计图表绘制？", options: ["NumPy", "Pandas", "Seaborn", "Requests"], answer: 2, category: "数据可视化" },
  { id: 24, question: "plt.subplots(2, 2) 创建了什么？", options: ["两个独立图表", "2x2 的子图网格", "四个独立图表", "错误"], answer: 1, category: "数据可视化" },
  { id: 25, question: "用于创建散点图的函数是？", options: ["plt.line()", "plt.scatter()", "plt.dot()", "plt.point()"], answer: 1, category: "数据可视化" },
  { id: 26, question: "以下哪个不是 Matplotlib 的颜色参数格式？", options: ["'red'", "'#FF0000'", "'r'", "'颜色红'"], answer: 3, category: "数据可视化" },
  { id: 27, question: "如何设置图表标题？", options: ["plt.title()", "plt.name()", "plt.header()", "plt.label()"], answer: 0, category: "数据可视化" },
  { id: 28, question: "Seaborn 的热力图函数是？", options: ["sns.heat()", "sns.heatmap()", "sns.hot()", "sns.temp()"], answer: 1, category: "数据可视化" },
  { id: 29, question: "创建饼图的函数是？", options: ["plt.pie()", "plt.circle()", "plt.ring()", "plt.round()"], answer: 0, category: "数据可视化" },
  { id: 30, question: "如何保存图表为文件？", options: ["plt.save()", "plt.export()", "plt.savefig()", "plt.write()"], answer: 2, category: "数据可视化" },

  // 31-40. 数据分析概念
  { id: 31, question: "数据分析的基本流程不包括以下哪项？", options: ["数据收集", "数据清洗", "数据删除", "数据可视化"], answer: 2, category: "数据分析" },
  { id: 32, question: "什么是缺失值？", options: ["数据中的零值", "数据中不存在或未记录的值", "数据中的负数", "数据中的异常值"], answer: 1, category: "数据分析" },
  { id: 33, question: "以下哪个是常用的数据清洗方法？", options: ["删除所有数据", "填充缺失值", "增加重复数据", "忽略异常值"], answer: 1, category: "数据分析" },
  { id: 34, question: "探索性数据分析 (EDA) 的主要目的是？", options: ["建立预测模型", "了解数据特征和规律", "数据可视化", "数据存储"], answer: 1, category: "数据分析" },
  { id: 35, question: "相关性分析用于研究什么？", options: ["变量之间的关系强度", "数据的平均值", "数据的分布", "数据的数量"], answer: 0, category: "数据分析" },
  { id: 36, question: "以下哪个指标不用于描述数据的集中趋势？", options: ["均值", "中位数", "众数", "标准差"], answer: 3, category: "数据分析" },
  { id: 37, question: "标准差用于衡量什么？", options: ["数据的平均值", "数据的离散程度", "数据的最大值", "数据的数量"], answer: 1, category: "数据分析" },
  { id: 38, question: "在数据分析中，『异常值』通常指的是？", options: ["数据的平均值", "与大部分数据差异很大的数据点", "数据的中位数", "缺失的数据"], answer: 1, category: "数据分析" },
  { id: 39, question: "RFM 模型中的 R 代表什么？", options: ["Recent (最近的)", "Recency (最近一次消费时间)", "Repeat (重复的)", "Random (随机的)"], answer: 1, category: "数据分析" },
  { id: 40, question: "A/B 测试的主要目的是？", options: ["测试两个版本哪个更好", "测试代码运行时间", "测试数据大小", "测试服务器性能"], answer: 0, category: "数据分析" },

  // 41-50. 统计基础
  { id: 41, question: "均值、中位数、众数中哪个受极端值影响最大？", options: ["均值", "中位数", "众数", "都一样"], answer: 0, category: "统计基础" },
  { id: 42, question: "正态分布中，约多少数据落在均值±1倍标准差范围内？", options: ["50%", "68%", "95%", "99%"], answer: 1, category: "统计基础" },
  { id: 43, question: "P 值小于 0.05 通常意味着？", options: ["结果不显著", "结果显著", "结果错误", "没有意义"], answer: 1, category: "统计基础" },
  { id: 44, question: "相关系数 r 的取值范围是？", options: ["0 到 1", "-1 到 1", "0 到 100", "-100 到 100"], answer: 1, category: "统计基础" },
  { id: 45, question: "以下哪种图表最适合展示数据分布？", options: ["饼图", "折线图", "直方图", "散点图"], answer: 2, category: "统计基础" },
  { id: 46, question: "样本量越大，统计结果通常？", options: ["越不可靠", "越可靠", "不变", "越复杂"], answer: 1, category: "统计基础" },
  { id: 47, question: "置信区间表示什么？", options: ["数据的范围", "估计值的不确定性范围", "数据的平均值", "数据的标准差"], answer: 1, category: "统计基础" },
  { id: 48, question: "假设检验中的原假设通常表示？", options: ["存在显著差异", "不存在显著差异", "数据正确", "数据错误"], answer: 1, category: "统计基础" },
  { id: 49, question: "以下哪个不是离散程度的度量？", options: ["方差", "标准差", "极差", "均值"], answer: 3, category: "统计基础" },
  { id: 50, question: "四分位数间距 (IQR) 是什么？", options: ["最大值减最小值", "第75百分位数减第25百分位数", "平均值加减标准差", "中位数的一半"], answer: 1, category: "统计基础" },

  // 51-60. 进阶 Pandas
  { id: 51, question: "df.pivot_table() 的主要作用是？", options: ["旋转表格", "创建透视表", "合并表格", "拆分表格"], answer: 1, category: "Pandas进阶" },
  { id: 52, question: "如何将字符串列转换为日期时间类型？", options: ["pd.to_datetime()", "pd.convert()", "df.datetime()", "pd.date()"], answer: 0, category: "Pandas进阶" },
  { id: 53, question: "df.apply() 方法的作用是？", options: ["应用函数到每一行/列", "追加数据", "删除数据", "排序数据"], answer: 0, category: "Pandas进阶" },
  { id: 54, question: "df.corr() 返回什么？", options: ["数据的行数", "列之间的相关系数矩阵", "数据的类型", "数据的缺失值"], answer: 1, category: "Pandas进阶" },
  { id: 55, question: "如何按多列排序 DataFrame？", options: ["df.sort_values(['col1', 'col2'])", "df.sort(['col1', 'col2'])", "df.order(['col1', 'col2'])", "df.sort_multi(['col1', 'col2'])"], answer: 0, category: "Pandas进阶" },
  { id: 56, question: "df.rolling(window=7).mean() 的作用是？", options: ["计算7天移动平均", "计算滚动标准差", "计算滚动最大值", "计算7倍均值"], answer: 0, category: "Pandas进阶" },
  { id: 57, question: "重置 DataFrame 索引的方法是？", options: ["df.reset_index()", "df.index_reset()", "df.reindex()", "df.new_index()"], answer: 0, category: "Pandas进阶" },
  { id: 58, question: "pd.cut() 函数的作用是？", options: ["将连续数据分箱", "删除数据", "合并数据", "切割字符串"], answer: 0, category: "Pandas进阶" },
  { id: 59, question: "df.isnull().sum() 返回什么？", options: ["每列的缺失值数量", "数据的总和", "每列的非空值数量", "数据的类型"], answer: 0, category: "Pandas进阶" },
  { id: 60, question: "如何选择多个列？", options: ["df[['col1', 'col2']]", "df.select('col1', 'col2')", "df.columns(['col1', 'col2'])", "df('col1', 'col2')"], answer: 0, category: "Pandas进阶" },

  // 61-70. 进阶 NumPy
  { id: 61, question: "np.reshape() 的作用是？", options: ["改变数组形状", "重置数组值", "复制数组", "删除数组"], answer: 0, category: "NumPy进阶" },
  { id: 62, question: "如何获取数组的形状？", options: ["arr.shape", "arr.size", "arr.length", "arr.dim"], answer: 0, category: "NumPy进阶" },
  { id: 63, question: "np.dot(a, b) 计算什么？", options: ["数组的点积/矩阵乘法", "数组的和", "数组的差", "数组的元素乘"], answer: 0, category: "NumPy进阶" },
  { id: 64, question: "np.arange(0, 10, 2) 返回什么？", options: ["[0, 2, 4, 6, 8]", "[0, 1, 2, 3, 4, 5, 6, 7, 8, 9]", "[1, 3, 5, 7, 9]", "[0, 2, 4, 6, 8, 10]"], answer: 0, category: "NumPy进阶" },
  { id: 65, question: "np.where(condition, x, y) 的作用是？", options: ["根据条件选择值", "查找元素位置", "替换所有值", "计算条件数量"], answer: 0, category: "NumPy进阶" },
  { id: 66, question: "如何获取数组的转置？", options: ["arr.T", "arr.transpose()", "以上都可以", "arr.reverse()"], answer: 2, category: "NumPy进阶" },
  { id: 67, question: "np.random.seed(42) 的作用是？", options: ["设置随机数种子", "生成42个随机数", "设置随机数范围", "随机打乱数组"], answer: 0, category: "NumPy进阶" },
  { id: 68, question: "np.linspace(0, 10, 5) 返回什么？", options: ["[0, 2.5, 5, 7.5, 10]", "[0, 1, 2, 3, 4]", "[0, 5, 10]", "[1, 2, 3, 4, 5]"], answer: 0, category: "NumPy进阶" },
  { id: 69, question: "广播 (Broadcasting) 是指什么？", options: ["数组在运算时自动扩展形状", "数组的复制", "数组的广播发送", "广播电台"], answer: 0, category: "NumPy进阶" },
  { id: 70, question: "np.unique() 的作用是？", options: ["获取数组中的唯一值", "删除重复值", "数组排序", "数组去重"], answer: 0, category: "NumPy进阶" },

  // 71-80. 进阶可视化
  { id: 71, question: "以下哪种图表最适合展示比例关系？", options: ["折线图", "柱状图", "饼图", "散点图"], answer: 2, category: "可视化进阶" },
  { id: 72, question: "箱线图 (Box Plot) 不展示以下哪个信息？", options: ["中位数", "四分位数", "异常值", "平均值"], answer: 3, category: "可视化进阶" },
  { id: 73, question: "Seaborn 的 pairplot() 用于？", options: ["绘制变量两两之间的关系", "绘制配对图", "展示成对数据", "以上都正确"], answer: 3, category: "可视化进阶" },
  { id: 74, question: "热力图最适合展示什么？", options: ["时间序列数据", "分类数据", "矩阵形式的数据", "文本数据"], answer: 2, category: "可视化进阶" },
  { id: 75, question: "如何设置图表的 x 轴标签？", options: ["plt.xlabel()", "plt.xaxis()", "plt.label_x()", "plt.set_xlabel()"], answer: 0, category: "可视化进阶" },
  { id: 76, question: "plt.legend() 的作用是？", options: ["添加图例", "添加标题", "添加坐标轴", "添加网格"], answer: 0, category: "可视化进阶" },
  { id: 77, question: "以下哪种图表最适合展示时间序列数据？", options: ["饼图", "散点图", "折线图", "柱状图"], answer: 2, category: "可视化进阶" },
  { id: 78, question: "Seaborn 的 FacetGrid 用于？", options: ["创建多面板图表", "创建3D图表", "创建动画图表", "创建交互式图表"], answer: 0, category: "可视化进阶" },
  { id: 79, question: "plt.grid(True) 的作用是？", options: ["添加网格线", "创建新图表", "删除坐标轴", "设置背景色"], answer: 0, category: "可视化进阶" },
  { id: 80, question: "设置中文字体显示的正确方法是？", options: ["plt.rcParams['font.sans-serif'] = ['SimHei']", "plt.chinese()", "plt.set_lang('zh')", "plt.font('chinese')"], answer: 0, category: "可视化进阶" },

  // 81-90. 实战项目相关
  { id: 81, question: "在电商销售数据分析中，以下哪个指标最能反映产品受欢迎程度？", options: ["产品颜色", "销售数量", "产品编号", "库存数量"], answer: 1, category: "项目实战" },
  { id: 82, question: "股票数据分析中，移动平均线 (MA) 主要用于？", options: ["预测股票代码", "识别价格趋势", "计算股息", "确定公司名称"], answer: 1, category: "项目实战" },
  { id: 83, question: "客户分群分析中，RFM 模型不包括以下哪个指标？", options: ["最近消费时间", "消费频率", "消费金额", "客户姓名"], answer: 3, category: "项目实战" },
  { id: 84, question: "在文本情感分析中，『积极』词汇通常会使整体评分？", options: ["提高", "降低", "不变", "无法判断"], answer: 0, category: "项目实战" },
  { id: 85, question: "A/B 测试中，样本量越大通常会？", options: ["结果越不可靠", "结果越可靠", "不影响结果", "使实验失败"], answer: 1, category: "项目实战" },
  { id: 86, question: "天气数据分析中，最常用的时间单位是？", options: ["秒", "分钟", "日/月", "世纪"], answer: 2, category: "项目实战" },
  { id: 87, question: "在数据分析报告中，最重要的部分通常是？", options: ["数据来源说明", "代码实现细节", "核心发现与业务建议", "数据大小统计"], answer: 2, category: "项目实战" },
  { id: 88, question: "体育数据分析中，常用的指标不包括？", options: ["胜率", "进球数", "助攻数", "球员的身高体重"], answer: 3, category: "项目实战" },
  { id: 89, question: "数据可视化大屏设计中，最重要的考虑因素是？", options: ["代码的美观程度", "关键业务指标的清晰展示", "使用最先进的技术", "图表的数量"], answer: 1, category: "项目实战" },
  { id: 90, question: "健康数据分析中，常用的指标不包括？", options: ["血压", "心率", "BMI", "星座"], answer: 3, category: "项目实战" },

  // 91-100. 综合应用题
  { id: 91, question: "以下哪个 Python 库主要用于数据处理与分析？", options: ["Pandas", "TensorFlow", "Flask", "Django"], answer: 0, category: "综合应用" },
  { id: 92, question: "以下哪项是数据分析师应该具备的核心能力？", options: ["编程技能", "统计学知识", "业务理解能力", "以上都是"], answer: 3, category: "综合应用" },
  { id: 93, question: "在数据分析项目中，数据清洗通常占用多少时间比例？", options: ["<10%", "约20%", "约50-80%", "100%"], answer: 2, category: "综合应用" },
  { id: 94, question: "以下哪个不是数据可视化的目的？", options: ["发现数据规律", "传达信息", "使数据更复杂", "支持决策"], answer: 2, category: "综合应用" },
  { id: 95, question: "在数据分析中，『相关性不等于因果关系』 这句话意味着？", options: ["相关的变量一定有因果关系", "两个变量相关但不一定有因果关系", "没有关系", "数据没有意义"], answer: 1, category: "综合应用" },
  { id: 96, question: "以下哪种情况最适合使用折线图？", options: ["展示不同类别的数量对比", "展示数据随时间的变化趋势", "展示数据的分布情况", "展示比例关系"], answer: 1, category: "综合应用" },
  { id: 97, question: "数据分析项目成功的关键因素不包括？", options: ["明确的业务问题", "高质量的数据", "复杂的算法", "有效的沟通"], answer: 2, category: "综合应用" },
  { id: 98, question: "以下哪个是良好的数据分析习惯？", options: ["不验证数据来源", "不记录分析过程", "从业务问题出发", "只看表面现象"], answer: 2, category: "综合应用" },
  { id: 99, question: "在 Python 中，以下哪个表达式是错误的？", options: ["len([1, 2, 3])", "[1, 2, 3] + [4, 5]", "{'a': 1}['a']", "(1, 2, 3)[0] = 4"], answer: 3, category: "综合应用" },
  { id: 100, question: "完成一个数据分析项目的正确顺序通常是？", options: ["数据收集 → 数据清洗 → 分析 → 可视化 → 报告", "可视化 → 分析 → 数据清洗 → 数据收集 → 报告", "报告 → 分析 → 数据收集 → 数据清洗 → 可视化", "随机进行"], answer: 0, category: "综合应用" },
];

// ==================== 成就数据 ====================
const ACHIEVEMENTS = [
  {
    id: 'first-code',
    name: '初出茅庐',
    description: '运行第一段代码',
    icon: '🚀',
    type: 'action',
    target: 1,
    action: 'run_code'
  },
  {
    id: 'code-10',
    name: '代码新星',
    description: '累计运行 10 次代码',
    icon: '💻',
    type: 'action',
    target: 10,
    action: 'run_code'
  },
  {
    id: 'code-50',
    name: '编程达人',
    description: '累计运行 50 次代码',
    icon: '👨‍💻',
    type: 'action',
    target: 50,
    action: 'run_code'
  },
  {
    id: 'code-100',
    name: '代码大师',
    description: '累计运行 100 次代码',
    icon: '🏆',
    type: 'action',
    target: 100,
    action: 'run_code'
  },
  {
    id: 'course-1',
    name: '学有所成',
    description: '完成第一门课程学习',
    icon: '📚',
    type: 'unique',
    target: 1,
    action: 'complete_course'
  },
  {
    id: 'course-3',
    name: '知识探索者',
    description: '完成 3 门课程学习',
    icon: '🎓',
    type: 'unique',
    target: 3,
    action: 'complete_course'
  },
  {
    id: 'course-all',
    name: '全能学霸',
    description: '完成所有课程学习',
    icon: '👑',
    type: 'unique',
    target: 5,
    action: 'complete_course'
  },
  {
    id: 'project-1',
    name: '项目新手',
    description: '完成第一个项目',
    icon: '🎯',
    type: 'unique',
    target: 1,
    action: 'complete_project'
  },
  {
    id: 'project-5',
    name: '实战专家',
    description: '完成 5 个项目',
    icon: '⭐',
    type: 'unique',
    target: 5,
    action: 'complete_project'
  },
  {
    id: 'project-all',
    name: '项目达人',
    description: '完成所有项目',
    icon: '💎',
    type: 'unique',
    target: 10,
    action: 'complete_project'
  },
  {
    id: 'quiz-10',
    name: '答题新秀',
    description: '正确回答 10 道题',
    icon: '✅',
    type: 'action',
    target: 10,
    action: 'correct_quiz'
  },
  {
    id: 'quiz-50',
    name: '答题能手',
    description: '正确回答 50 道题',
    icon: '📝',
    type: 'action',
    target: 50,
    action: 'correct_quiz'
  },
  {
    id: 'quiz-100',
    name: '答题大师',
    description: '正确回答 100 道题',
    icon: '🎖️',
    type: 'action',
    target: 100,
    action: 'correct_quiz'
  },
  {
    id: 'time-30',
    name: '勤奋学子',
    description: '累计学习 30 分钟',
    icon: '⏰',
    type: 'time',
    target: 30,
    action: 'study_time'
  },
  {
    id: 'time-60',
    name: '学习达人',
    description: '累计学习 1 小时',
    icon: '🔥',
    type: 'time',
    target: 60,
    action: 'study_time'
  },
  {
    id: 'time-180',
    name: '时间管理大师',
    description: '累计学习 3 小时',
    icon: '⏳',
    type: 'time',
    target: 180,
    action: 'study_time'
  },
  {
    id: 'time-600',
    name: '坚持不懈',
    description: '累计学习 10 小时',
    icon: '🌟',
    type: 'time',
    target: 600,
    action: 'study_time'
  },
  {
    id: 'time-1800',
    name: '数据科学家之路',
    description: '累计学习 30 小时',
    icon: '🏅',
    type: 'time',
    target: 1800,
    action: 'study_time'
  }
];
