/**
 * 日期转农历
 * @author zs.duan
 * @date 2026-12-11
 * */

export type CalendarResult = {
    /** 公历年 */
    gregorianYear: string | null;
    /** 公历月 */
    gregorianMonth: string | null;
    /** 公历日 */
    gregorianDay: string | null;
    /** 星期 */
    weekday: Weekday | null;
    /** 时 */
    hours: string | null;
    /** 分 */
    minutes: string | null;
    /** 秒 */
    seconds: string | null;
    /** 农历年 */
    lunarYear: string | null;
    /** 农历月 */
    lunarMonth: string | null;
    /** 农历日 */
    lunarDay: string | null;
    /** 农历天干地支纪年 */
    lunarYearCn: string;
    /** 农历中文月 */
    lunarMonthCn: string;
    /** 农历中文日 */
    lunarDayCn: string;
    /** 农历生肖 */
    zodiacYear: Zodiac;
    /** 节气 */
    solarTerm: string;
    /** 公历节日 */
    gregorianFestival: string;
    /** 农历节日 */
    lunarFestival: string;
}

function emptyCalendar(): CalendarResult { return {
    gregorianYear: null,
    gregorianMonth: null,
    gregorianDay: null,
    weekday: null,
    hours: null,
    minutes: null,
    seconds: null,
    lunarYear: null,
    lunarMonth: null,
    lunarDay: null,
    lunarYearCn: "",
    lunarMonthCn: "",
    lunarDayCn: "",
    zodiacYear: "鼠",
    solarTerm: "",
    gregorianFestival: "",
    lunarFestival: "",
} }

// 年份列表
let lunarInfo = [
    0x04bd8, 0x04ae0, 0x0a570, 0x054d5, 0x0d260, 0x0d950, 0x16554, 0x056a0,
    0x09ad0, 0x055d2, 0x04ae0, 0x0a5b6, 0x0a4d0, 0x0d250, 0x1d255, 0x0b540,
    0x0d6a0, 0x0ada2, 0x095b0, 0x14977, 0x04970, 0x0a4b0, 0x0b4b5, 0x06a50,
    0x06d40, 0x1ab54, 0x02b60, 0x09570, 0x052f2, 0x04970, 0x06566, 0x0d4a0,
    0x0ea50, 0x06e95, 0x05ad0, 0x02b60, 0x186e3, 0x092e0, 0x1c8d7, 0x0c950,
    0x0d4a0, 0x1d8a6, 0x0b550, 0x056a0, 0x1a5b4, 0x025d0, 0x092d0, 0x0d2b2,
    0x0a950, 0x0b557, 0x06ca0, 0x0b550, 0x15355, 0x04da0, 0x0a5d0, 0x14573,
    0x052d0, 0x0a9a8, 0x0e950, 0x06aa0, 0x0aea6, 0x0ab50, 0x04b60, 0x0aae4,
    0x0a570, 0x05260, 0x0f263, 0x0d950, 0x05b57, 0x056a0, 0x096d0, 0x04dd5,
    0x04ad0, 0x0a4d0, 0x0d4d4, 0x0d250, 0x0d558, 0x0b540, 0x0b5a0, 0x195a6,
    0x095b0, 0x049b0, 0x0a974, 0x0a4b0, 0x0b27a, 0x06a50, 0x06d40, 0x0af46,
    0x0ab60, 0x09570, 0x04af5, 0x04970, 0x064b0, 0x074a3, 0x0ea50, 0x06b58,
    0x055c0, 0x0ab60, 0x096d5, 0x092e0, 0x0c960, 0x0d954, 0x0d4a0, 0x0da50,
    0x07552, 0x056a0, 0x0abb7, 0x025d0, 0x092d0, 0x0cab5, 0x0a950, 0x0b4a0,
    0x0baa4, 0x0ad50, 0x055d9, 0x04ba0, 0x0a5b0, 0x15176, 0x052b0, 0x0a930,
    0x07954, 0x06aa0, 0x0ad50, 0x05b52, 0x04b60, 0x0a6e6, 0x0a4e0, 0x0d260,
    0x0ea65, 0x0d530, 0x05aa0, 0x076a3, 0x096d0, 0x04bd7, 0x04ad0, 0x0a4d0,
    0x1d0b6, 0x0d250, 0x0d520, 0x0dd45, 0x0b5a0, 0x056d0, 0x055b2, 0x049b0,
    0x0a577, 0x0a4b0, 0x0aa50, 0x1b255, 0x06d20, 0x0ada0,
];

const zodiacs = [
    "鼠", "牛", "虎", "兔", "龙", "蛇",
    "马", "羊", "猴", "鸡", "狗", "猪",
] as const;

// 自动得到 "鼠" | "牛" | ... | "猪"
type Zodiac = (typeof zodiacs)[number];

const Gan = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"] as const;
type Gan = (typeof Gan)[number];

const Zhi = [
    "子", "丑", "寅", "卯", "辰", "巳",
    "午", "未", "申", "酉", "戌", "亥",
] as const;
type Zhi = (typeof Zhi)[number];

const weekday = [
    "星期一", "星期二", "星期三", "星期四",
    "星期五", "星期六", "星期日",
] as const;
type Weekday = (typeof weekday)[number];

/**节日item*/
export type FestivalItem = {
    /**节日名称*/
    name: string,
    /**农历月*/
    mouth: string | number,
    /**农历日*/
    day: string | number,
}
const traditional_festival: FestivalItem[] = [
    {
        name: "除夕",
        mouth: "腊月",
        day: "三十",
    },
    {
        name: "大年初一",
        mouth: "正月",
        day: "初一",
    },
    {
        name: "元宵节",
        mouth: "正月",
        day: "十五",
    },
    {
        name: "端午节",
        mouth: "五月",
        day: "初五",
    },
    {
        name: "七夕节",
        mouth: "七月",
        day: "初七",
    },
    {
        name: "中秋节",
        mouth: "八月",
        day: "十五",
    },
    {
        name: "重阳节",
        mouth: "九月",
        day: "初九",
    },
    {
        name: "腊八节",
        mouth: "腊月",
        day: "初八",
    },
    {
        name: "龙抬头",
        mouth: "二月",
        day: "初二",
    },
    {
        name: "中元节",
        mouth: "七月",
        day: "十五",
    },
];


const festival: FestivalItem[] = [
    {
        name: "清明节",
        mouth: 4,
        day: 5,
    },
    {
        name: "国际妇女节",
        mouth: 3,
        day: 8,
    },
    {
        name: "植树节",
        mouth: 3,
        day: 12,
    },
    {
        name: "国际劳动节",
        mouth: 5,
        day: 1,
    },
    {
        name: "儿童节",
        mouth: 6,
        day: 1,
    },
    {
        name: "中国共产党诞生纪念日",
        mouth: 7,
        day: 1,
    },
    {
        name: "中国人民解放军建军纪念日",
        mouth: 8,
        day: 1,
    },
    {
        name: "教师节",
        mouth: 9,
        day: 10,
    },
    {
        name: "国庆节",
        mouth: 10,
        day: 1,
    },
    {
        name: "元旦",
        mouth: 1,
        day: 1,
    },
    {
        name: "平安夜",
        mouth: 12,
        day: 24,
    },
    {
        name: "圣诞节",
        mouth: 12,
        day: 25,
    },
    {
        name: "感恩节",
        mouth: 11,
        day: 25,
    },
    {
        name: "父亲节",
        mouth: 6,
        day: 20,
    },
    {
        name: "愚人节",
        mouth: 4,
        day: 1,
    },
    {
        name: "消费者权益保护日",
        mouth: 3,
        day: 15,
    },
    {
        name: "青年节",
        mouth: 5,
        day: 4,
    },
];

/** 传统农历节日，供倒数日默认数据和日历展示复用。 */
export const traditionalFestivals: readonly FestivalItem[] = traditional_festival;
/** 公历节日及新年节日，供倒数日默认数据和日历展示复用。 */
export const solarFestivals: readonly FestivalItem[] = festival;

//==== 传入 offset 传回干支, 0=甲子
function cyclical(num: number) {
    return Gan[num % 10] + Zhi[num % 12];
}

//==== 传回农历 year年的总天数
function lYearDays(year: number) {
    let i,
        sum = 348;
    for (i = 0x8000; i > 0x8; i >>= 1) {
        sum += lunarInfo[year - 1900] & i ? 1 : 0;
    }
    return sum + leapDays(year);
}

//==== 传回农历 year年闰月的天数
function leapDays(year: number) {
    if (leapMonth(year)) {
        return lunarInfo[year - 1900] & 0x10000 ? 30 : 29;
    } else {
        return 0;
    }
}

//==== 传回农历 year年闰哪个月 1-12 , 没闰传回 0
function leapMonth(year: number) {
    return lunarInfo[year - 1900] & 0xf;
}

//==== 传回农历 year年month月的总天数
function monthDays(year: number, month: number) {
    return lunarInfo[year - 1900] & (0x10000 >> month) ? 30 : 29;
}

//==== 算出农历, 传入日期对象, 传回农历日期对象
//     该对象属性有 农历年year 农历月month 农历日day 是否闰年isLeap yearCyl dayCyl monCyl
function Lunar(objDate: Date): {
    year: number,
    month: number,
    day: number,
    isLeap: boolean,
    leap: number,
    yearCyl: number,
    dayCyl: number,
    monCyl: number,
} {
    let i,
        temp = 0;
    let baseDate = new Date(1900, 0, 31);
    let offset = Math.floor((objDate.getTime() - baseDate.getTime()) / 86400000);

    let dayCyl = offset + 40;
    let monCyl = 14;

    for (i = 1900; i < 2050 && offset > 0; i++) {
        temp = lYearDays(i);
        offset -= temp;
        monCyl += 12;
    }
    if (offset < 0) {
        offset += temp;
        i--;
        monCyl -= 12;
    }
    //农历年
    let year = i;
    let yearCyl = i - 1864;

    let leap = leapMonth(i); //闰哪个月
    let isLeap = false; //是否闰年

    for (i = 1; i < 13 && offset > 0; i++) {
        //闰月
        if (leap > 0 && i === leap + 1 && isLeap === false) {
            --i;
            isLeap = true;
            temp = leapDays(year);
        } else {
            temp = monthDays(year, i);
        }

        //解除闰月
        if (isLeap === true && i === leap + 1) {
            isLeap = false;
        }

        offset -= temp;
        if (isLeap === false) {
            monCyl++;
        }
    }

    if (offset === 0 && leap > 0 && i === leap + 1)
        if (isLeap) {
            isLeap = false;
        } else {
            isLeap = true;
            --i;
            --monCyl;
        }

    if (offset < 0) {
        offset += temp;
        --i;
        --monCyl;
    }
    //农历月
    let month = i;
    //农历日
    let day = offset + 1;

    return {
        year: year,
        month: month,
        day: day,
        isLeap: isLeap,
        leap: leap,
        yearCyl: yearCyl,
        dayCyl: dayCyl,
        monCyl: monCyl,
    };
}

//==== 中文日期 m为传入月份，d为传入日期
function cDay(m: number, d: number) {
    let nStr1 = [
        "日",
        "一",
        "二",
        "三",
        "四",
        "五",
        "六",
        "七",
        "八",
        "九",
        "十",
    ];
    let nStr2 = ["初", "十", "廿", "卅", ""];
    //农历中文月
    let lunarMonthCn;
    //农历中文日
    let lunarDayCn;
    if (m > 10) {
        lunarMonthCn = "十" + nStr1[m - 10];
        if (nStr1[m - 10] == "二") {
            lunarMonthCn = "腊";
        }
        if(nStr1[m - 10] == "一"){
            lunarMonthCn = "冬";
        }
    } else {
        lunarMonthCn = nStr1[m];
        if (nStr1[m] == "一") {
            lunarMonthCn = "正";
        }
    }
    lunarMonthCn += "月";

    switch (d) {
        case 10:
            lunarDayCn = "初十";
            break;
        case 20:
            lunarDayCn = "二十";
            break;
        case 30:
            lunarDayCn = "三十";
            break;
        default:
            lunarDayCn = nStr2[Math.floor(d / 10)] + nStr1[d % 10];
    }
    return {
        lunarMonthCn: lunarMonthCn,
        lunarDayCn: lunarDayCn,
    };
}

//节气
// 按地球每转过15°为一节气，因为地球轨道是椭圆所以会存在计算误差，数组里数据对应各个节气距离一年起点的毫秒数
// 31556925974.7为地球公转周期天数换算的毫秒数(约365.2422天)
// Date.UTC(1900,0,6,2,5)为日期1900-01-06 02:05毫秒数
function getSolarTerm(GY: number, GD: number, GM: number) {
    let sTermInfo = [
        0, 21208, 42467, 63836, 85337, 107014, 128867, 150921, 173149, 195551,
        218072, 240693, 263343, 285989, 308563, 331033, 353350, 375494, 397447,
        419210, 440795, 462224, 483532, 504758,
    ];
    let solarTerm = [
        "小寒",
        "大寒",
        "立春",
        "雨水",
        "惊蛰",
        "春分",
        "清明",
        "谷雨",
        "立夏",
        "小满",
        "芒种",
        "夏至",
        "小暑",
        "大暑",
        "立秋",
        "处暑",
        "白露",
        "秋分",
        "寒露",
        "霜降",
        "立冬",
        "小雪",
        "大雪",
        "冬至",
    ];

    let solarTerms = "";
    let tmp1 = new Date(
        31556925974.7 * (GY - 1900) +
        sTermInfo[GM * 2 + 1] * 60000 +
        Date.UTC(1900, 0, 6, 2, 5)
    );
    let tmp2 = tmp1.getUTCDate();
    if (tmp2 === GD) solarTerms = solarTerm[GM * 2 + 1];
    tmp1 = new Date(
        31556925974.7 * (GY - 1900) +
        sTermInfo[GM * 2] * 60000 +
        Date.UTC(1900, 0, 6, 2, 5)
    );
    tmp2 = tmp1.getUTCDate();
    if (tmp2 === GD) solarTerms = solarTerm[GM * 2];

    return solarTerms;
}

// 获取传统节日
function getTraditionalFestival(mouth: string, day: string, now: Date) {

    let Festival = traditional_festival.filter((item) => {
        return item.mouth == mouth && item.day == day;
    });
    // 处理腊月廿九 就是过年的问题
    if (mouth === '腊月' && day == '廿九' && now != null && typeof now === 'object') {
        let lunarDayCn = cDay(now.getMonth(), now.getDate()).lunarDayCn;
        if (lunarDayCn !== '三十') {
            return "春节"
        }
    }
    return Festival.length ? Festival[0].name : "";
}

// 获取公立节日
function getFestival(mouth: number, day: number) {
    let Festival = festival.filter((item) => {
        return item.mouth == mouth && item.day == day;
    });
    return Festival.length ? Festival[0].name : "";
}

type options = {
    time?: string | number | Date,
    success?: (reslut: CalendarResult) => void,
    fail?: (error: Error) => void,
}
/**
 * @name 获取农历
 * @param {object} option 配置对象
 * @param {string | number | Date } [option.time] 时间
 * @param {Function} [option.success] 成功返回
 * @param {Function} [option.fail] 失败返回
 * @return {
 *   gregorianYear: null, //公历年
 *   gregorianMonth: null, //公历月
 *   gregorianDay: null, //公历日
 *   weekday: null, //星期
 *   hours: null,
 *   minutes: null,
 *   seconds: null,
 *   lunarYear: null, //农历年
 *   lunarMonth: null, //农历月
 *   lunarDay: null, //农历日
 *   lunarYearCn: "", //农历天干地支纪年
 *   lunarMonthCn: "", //农历中文月
 *   lunarDayCn: "", //农历中文日
 *   zodiacYear: "", //农历生肖年
 *   solarTerm: "", //节气
 *   gregorianFestival: "", //公历节日
 *   lunarFestival: "", //农历节日
 * }
*/
export function getCalendar(option?: options | string): CalendarResult {
    let options: { time: string | number | Date, success: (reslut: CalendarResult) => void, fail: (error: any) => void } = {
        time: "",
    success: () => { },
    fail: () => { },
    }
    if (option && typeof option !== "object") {
        options.time = option;
        option = {};
    }
    Object.assign(options, option);
    try {
        options.time = options.time ? new Date(options.time as string | number | Date) : new Date();
    } catch (error) {
        options.fail(error);
        throw error
    }
    const now = options.time as Date;
    if (!(now instanceof Date) || Number.isNaN(now.getTime())) {
        const error = new Error("时间格式错误");
        options.fail(error);
        throw error;
    }
    const calendar = emptyCalendar();
    //用于计算农历年月日的数据
    let GY = now.getFullYear();
    let GM = now.getMonth();
    let GD = now.getDate();

    let year = now.getFullYear();
    let month: number | string = now.getMonth() + 1;
    let date: number | string = now.getDate();
    let hours: number | string = now.getHours();
    let minutes: number | string = now.getMinutes();
    let seconds: number | string = now.getSeconds();
    month = month.toString().padStart(2, "0");
    date = date.toString().padStart(2, "0");
    hours = hours.toString().padStart(2, "0");
    minutes = minutes.toString().padStart(2, "0");
    seconds = seconds.toString().padStart(2, "0");

    //公历年月日、星期、时分秒
    calendar.gregorianYear = year.toString();
    calendar.gregorianMonth = month;
    calendar.gregorianDay = date;
    calendar.weekday = weekday[(now.getDay() + 6) % 7];
    calendar.hours = hours;
    calendar.minutes = minutes;
    calendar.seconds = seconds;
    calendar.gregorianFestival = getFestival(Number(month), Number(date));

    //去掉时分秒的日期
    let sDObj = new Date(GY, GM, GD);
    let lDObj = Lunar(sDObj);

    //农历年月日、生肖年
    calendar.lunarYear = lDObj.year.toString();
    calendar.lunarMonth = lDObj.month.toString();
    calendar.lunarDay = lDObj.day.toString();

    // 如果年份小于今年 则 多减去1年
    if (lDObj.year < year) {
        calendar.zodiacYear = zodiacs[(GY - 5) % 12];
        calendar.lunarYearCn = cyclical(GY - 1900 + 35);
    } else {
        calendar.zodiacYear = zodiacs[(GY - 4) % 12];
        calendar.lunarYearCn = cyclical(GY - 1900 + 36);
    }
    calendar.lunarMonthCn = cDay(lDObj.month, lDObj.day).lunarMonthCn;
    calendar.lunarDayCn = cDay(lDObj.month, lDObj.day).lunarDayCn;

    calendar.lunarFestival = getTraditionalFestival(
        calendar.lunarMonthCn,
        calendar.lunarDayCn,
        now
    );
    //节气
    calendar.solarTerm = getSolarTerm(GY, GD, GM);
    options.success(calendar);
    return calendar;
}

/** 农历年份允许的取值范围 */
const MIN_YEAR = 1970;
const MAX_YEAR = 2999;

/** lunarInfo 数据表实际覆盖的年份区间 (1900 ~ 1900+len-1) */
const DATA_MIN = 1900;
const DATA_MAX = 1900 + lunarInfo.length - 1; // 当前数据表 -> 2049

/** getSolarByLunar 入参 */
export type LunarToSolarOptions = {
    /** 第几年: 0=当年, -1=去年, 1=明年, 任意整数; 与 year 二选一, 都不传按当年 */
    offset?: number;
    /** 农历年份(绝对值, 如 2026); 传了则优先于 offset */
    year?: number;
    /** 农历月份, 必填; 支持数字 1-12, 或中文月名 正月/二月…冬月/腊月, 可带"闰"前缀(如 闰二月) */
    month: number | string;
    /** 是否闰月, 默认 false; month 须等于该年的闰月才可为 true */
    isLeap?: boolean;
    /** 农历日, 默认 "初一"; 支持 1-30 数字, 或 初一/十二/廿二/三十 等中文 */
    day?: number | string;
    /** 时 0-23, 默认 0 */
    hours?: number;
    /** 分 0-59, 默认 0 */
    minutes?: number;
    /** 秒 0-59, 默认 0 */
    seconds?: number;
    /** 成功回调 */
    success?: (result: LunarToSolarResult) => void;
    /** 失败回调 */
    fail?: (error: Error) => void;
};

/** getSolarByLunar 返回结果 */
export type LunarToSolarResult = {
    /** 完整 Date 对象(本地时区, 按公历年/月/日精确构造) */
    date: Date;
    /** 公历年 */
    gregorianYear: number;
    /** 公历月 1-12 */
    gregorianMonth: number;
    /** 公历日 1-31 */
    gregorianDay: number;
    /** 星期, 如 "星期四" */
    weekday: Weekday;
    /** 时 0-23 */
    hours: number;
    /** 分 0-59 */
    minutes: number;
    /** 秒 0-59 */
    seconds: number;
    /** 形如 "2026-02-17 00:00:00" */
    datetime: string;
    /** 回显: 命中的农历 年-月-日(-闰) */
    lunar: string;
    /** 农历中文完整表述, 如 "丙午 马(2026)年冬月初三" */
    lunarCn: string;
};

const CN_NUM: Record<string, number> = {
    零: 0, 一: 1, 二: 2, 三: 3, 四: 4,
    五: 5, 六: 6, 七: 7, 八: 8, 九: 9, 十: 10,
};

/** 民间月别名 -> 序号: 正月=1, 冬月=11, 腊月=12 */
const MONTH_ALIAS: Record<string, number> = {
    正: 1, 冬: 11, 腊: 12,
};

/** 序号 -> 民间月别名(用于 lunarCn 回显): 1=正月, 11=冬月, 12=腊月, 其余数字月 */
function monthCnName(m: number): string {
    if (m === 1) return "正月";
    if (m === 11) return "冬月";
    if (m === 12) return "腊月";
    return m + "月";
}

/** 数字日(1-30) -> 中文日, 用于 lunarCn 回显 */
const LUNAR_DAY_CN = [
    "初一", "初二", "初三", "初四", "初五", "初六", "初七", "初八", "初九", "初十",
    "十一", "十二", "十三", "十四", "十五", "十六", "十七", "十八", "十九", "二十",
    "廿一", "廿二", "廿三", "廿四", "廿五", "廿六", "廿七", "廿八", "廿九", "三十",
];

/** 中文月序号: 一..十 复用 CN_NUM, 另补 十一/十二 */
function cnMonthNum(s: string): number | null {
    if (CN_NUM[s] !== undefined) return CN_NUM[s]; // 一..十
    if (s === "十一") return 11;
    if (s === "十二") return 12;
    return null;
}

/**
 * 解析农历月: 兼容 数字 1-12 / "1".."12" / 正月..腊月 / 一月..十二月,
 * 前导"闰"(闰二月) 会被剥离并置 leap=true。
 * @return month 解析结果(null 表示非法), leap 名称是否自带"闰"
 */
function parseLunarMonth(input: number | string): { month: number | null; leap: boolean } {
    if (typeof input === "number") {
        const m = Math.trunc(input);
        return { month: Number.isInteger(input) && m >= 1 && m <= 12 ? m : null, leap: false };
    }
    let s = String(input).trim();
    let leap = false;
    if (s === "") return { month: null, leap: false };
    if (s.startsWith("闰")) {
        leap = true;
        s = s.slice(1);
    }
    if (s.endsWith("月")) s = s.slice(0, -1);
    if (s === "") return { month: null, leap };
    if (MONTH_ALIAS[s] !== undefined) return { month: MONTH_ALIAS[s], leap };
    if (/^\d+$/.test(s)) {
        const n = Number(s);
        return { month: n >= 1 && n <= 12 ? n : null, leap };
    }
    const c = cnMonthNum(s);
    if (c !== null) return { month: c, leap };
    return { month: null, leap };
}

/** 解析农历日: 兼容 数字/数字串/初一..三十/十/廿/卅 等, 非法返回 null */
function parseLunarDay(input: number | string): number | null {
    if (typeof input === "number") {
        return Number.isInteger(input) && input >= 1 && input <= 30 ? input : null;
    }
    const s = String(input).trim();
    if (/^\d+$/.test(s)) {
        const n = Number(s);
        return n >= 1 && n <= 30 ? n : null;
    }
    if (s === "十" || s === "初十") return 10;
    if (s === "二十" || s === "廿") return 20;
    if (s === "三十" || s === "卅") return 30;
    if (CN_NUM[s] !== undefined) return CN_NUM[s]; // 一..九 等裸中文
    const first = s.charAt(0);
    const tail = CN_NUM[s.charAt(1)];
    if (s.length === 2 && tail !== undefined) {
        if (first === "初") return tail;      // 初一..初九
        if (first === "十") return 10 + tail; // 十一..十九
        if (first === "廿") return 20 + tail; // 廿一..廿九
    }
    return null;
}

/** 农历(年,月,日,闰) 距基准日 1900-01-31 的天数偏移 */
function lunarToSolarOffset(year: number, month: number, day: number, isLeap: boolean): number {
    let offset = 0;
    for (let y = 1900; y < year; y++) {
        offset += lYearDays(y);
    }
    const leap = leapMonth(year);
    for (let m = 1; m < month; m++) {
        offset += monthDays(year, m);
        if (m === leap) {
            offset += leapDays(year); // 闰 leap 月排在 leap 月之后
        }
    }
    if (isLeap) {
        offset += monthDays(year, month); // 目标是闰月, 需跳过同名正常月
    }
    offset += day - 1;
    return offset;
}

/** 组装农历中文完整表述, 如 "丙午 马(2026)年冬月初三" */
function buildLunarCn(lunarYear: number, month: number, day: number, isLeap: boolean): string {
    const ganIndex = (lunarYear - 4) % 10; // 以 1984 甲子 为基准回推
    const zhiIndex = (lunarYear - 4) % 12;
    const gan = Gan[ganIndex];
    const zhi = Zhi[zhiIndex];
    const zodiac = zodiacs[zhiIndex];
    const monthCn = monthCnName(month);
    const dayCn = LUNAR_DAY_CN[day - 1];
    return gan + zhi + " " + zodiac + "(" + lunarYear + ")年" + (isLeap ? "闰" : "") + monthCn + dayCn;
}

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * @name 农历转公历
 * @param option 配置对象, 见 LunarToSolarOptions
 * @return 成功返回 LunarToSolarResult, 失败返回 undefined(同时触发 fail)
 * @example  // 农历 2026 正月初一 早上 08:30:00 -> 2026-02-17 (星期二)
    getSolarByLunar({ year: 2026, month: 1, day: '初一', hours: 8, minutes: 30, seconds: 0 });

    // 当年(offset=0) 腊月廿九, 用回调
    getSolarByLunar({
        offset: 0,
        month: 12,
        day: '廿九',
        success: (r) => console.log(r.datetime),
        fail: (e) => console.error(e.message),
    });

    // 明年(offset=1) 闰二月初一; 若明年该月无闰月, 会走 fail
    getSolarByLunar({ offset: 1, month: 2, isLeap: true, day: 1 });

    // 不存在的 "六月三十" -> fail: 该月只有 29 天
    getSolarByLunar({ year: 1997, month: 6, day: '三十' });

    // 注意: 年份虽允许到 2999, 但当前 lunarInfo 只到 2049 年;
    // 传 2050 及以上会 fail 并提示扩充数据表。要真正支持到 2999,
    // 需把 lunarInfo 补到 1100 项(每一年一个十六进制编码)。
 */
export function getSolarByLunar(option: LunarToSolarOptions): LunarToSolarResult | undefined {
    const fail = option.fail ?? (() => {});
    const success = option.success ?? (() => {});

    try {
        // ---- 1/2. 定农历年: year(绝对) 优先, 否则 当年 + offset(相对) ----
        let absYear: number;
        if (option.year != null) {
            absYear = Math.trunc(option.year);
        } else {
            const thisYear = new Date().getFullYear();
            absYear = thisYear + Math.trunc(option.offset ?? 0);
        }
        if (absYear < MIN_YEAR || absYear > MAX_YEAR) {
            throw new Error("农历年 " + absYear + " 超出允许范围 [" + MIN_YEAR + ", " + MAX_YEAR + "]");
        }
        if (absYear < DATA_MIN || absYear > DATA_MAX) {
            throw new Error(
                "lunarInfo 数据表仅覆盖 " + DATA_MIN + "-" + DATA_MAX + " 年, 无法计算 " + absYear + " 年; 请扩充 lunarInfo 后再使用"
            );
        }

        // ---- 3. 月份必填: 数字 1-12 或 中文月名(正月/二月…冬月/腊月) ----
        const parsedMonth = parseLunarMonth(option.month);
        if (parsedMonth.month == null) {
            throw new Error(
                "农历月份 \"" + option.month + "\" 无法解析, 应为 1-12 的数字或 正月/二月…冬月/腊月 等中文(可带\"闰\"前缀)"
            );
        }
        const month = parsedMonth.month;

        // ---- 闰月合法性: isLeap 选项 或 名称里的"闰"前缀, 任一为真即视为闰月 ----
        const isLeap = !!option.isLeap || parsedMonth.leap;
        const leap = leapMonth(absYear);
        if (isLeap && leap !== month) {
            throw new Error(absYear + " 年的闰月是" + (leap > 0 ? leap + "月" : "无") + ", 不存在闰" + month + "月");
        }

        // ---- 4. 日: 默认初一, 支持中文; 并校验不超过该月实际天数 ----
        const day = parseLunarDay(option.day ?? "初一");
        if (day == null) {
            throw new Error("农历日 \"" + option.day + "\" 无法解析, 应为 1-30 或 初一..三十 等中文");
        }
        const monthLen = isLeap ? leapDays(absYear) : monthDays(absYear, month);
        if (day > monthLen) {
            throw new Error(absYear + "年" + (isLeap ? "闰" : "") + month + "月只有 " + monthLen + " 天, 不存在" + day + "日");
        }

        // ---- 5. 时分秒 ----
        const hours = Math.trunc(option.hours ?? 0);
        const minutes = Math.trunc(option.minutes ?? 0);
        const seconds = Math.trunc(option.seconds ?? 0);
        if (hours < 0 || hours > 23) throw new Error("时 " + hours + " 非法, 应为 0-23");
        if (minutes < 0 || minutes > 59) throw new Error("分 " + minutes + " 非法, 应为 0-59");
        if (seconds < 0 || seconds > 59) throw new Error("秒 " + seconds + " 非法, 应为 0-59");

        // ---- 换算 ----
        // 关键(修复): 用 Date.UTC 做纯历法天数累加(UTC 全年无夏令时, 每天恰为
        // 86400000ms), 取 UTC 的 年/月/日 作为正确公历日期; 再按该 年/月/日 在
        // 本地时区构造 Date。绝不能用 new Date(1900,0,31).getTime() 作基准 ——
        // 1900 年中国时区是 LMT UTC+8:05:43, 那个 5分43秒 的残留偏移会让
        // toISOString 出现 "15:54:17" 类脏时刻, 并使最终公历日整体少算一天。
        const offset = lunarToSolarOffset(absYear, month, day, isLeap);
        const sDate = new Date(Date.UTC(1900, 0, 31) + offset * 86400000);
        const gregorianYear = sDate.getUTCFullYear();
        const gregorianMonth = sDate.getUTCMonth() + 1;
        const gregorianDay = sDate.getUTCDate();
        // 用本地时区按 年/月/日 直接构造, 不受历史夏令时 / 1900 LMT 偏移影响
        const date = new Date(gregorianYear, gregorianMonth - 1, gregorianDay, hours, minutes, seconds);
        const dow = date.getDay();

        const result: LunarToSolarResult = {
            date,
            gregorianYear,
            gregorianMonth,
            gregorianDay,
            weekday: weekday[(dow + 6) % 7],
            hours,
            minutes,
            seconds,
            datetime:
                gregorianYear + "-" + pad(gregorianMonth) + "-" + pad(gregorianDay) +
                " " + pad(hours) + ":" + pad(minutes) + ":" + pad(seconds),
            lunar: absYear + "-" + (isLeap ? "闰" : "") + month + "-" + day,
            lunarCn: buildLunarCn(absYear, month, day, isLeap),
        };

        success(result);
        return result;
    } catch (error) {
        fail(error as Error);
        return undefined;
    }
}


export default { getSolarByLunar, getCalendar };
