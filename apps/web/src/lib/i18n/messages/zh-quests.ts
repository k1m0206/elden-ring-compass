// 任务线文案的中文翻译（步骤标题、地点说明、备注、人物简介、奖励）。
// 键是 `lib/quests` 里的英文原文，值是对应中文；缺失时回退英文。
// 由 scripts/ 之外的本地脚本按原文批量生成，改动请连同英文原文一起提交。

export const questMessages: Readonly<Record<string, string>> = {
  'Age of Fracture': '破碎时代',
  'Age of the Duskborn': '暮色诞生',
  'Age of the Stars': '星星的时代',
  'Blessing of Despair': '绝望的祝福',
  'Lord of Frenzied Flame': '癫火之王',
  'Light any Site of Grace in Liurnia': '点亮利耶尼亚的任意赐福',
  'Light any Site of Grace on the Altus Plateau': '点亮亚坛高原的任意赐福',
  'Light any Site of Grace in the Mountaintops of the Giants':
    '点亮巨人山顶的任意赐福',
  'Start the Radahn Festival (hear of Radahn from Sellen or Seluvis, or reach the Altus Plateau)':
    '开启拉塔恩祭典（从瑟濂或赛尔维斯处听说拉塔恩，或抵达亚坛高原）',
  'Accept the Frenzied Flame from the Three Fingers': '从三指处接受癫火',
  'Burn the Erdtree at the Forge of the Giants': '在巨人火焰大锅烧毁黄金树',
  'Enter the Land of Shadow (touch the cocoon in Mohg’s palace)':
    '进入幽影地（触碰蒙格宫殿里的茧）',
  'Break Miquella’s charm (approach the Shadow Keep’s front gate, or head east past Bonny Village)':
    '破除米凯拉的魅惑（靠近幽影城正门，或往东绕过邦尼村）',
  'Burn the Sealing Tree and enter Enir-Ilim': '烧毁封印树并进入艾尼尔·伊利姆',
  'Stormhill, north of the Warmaster’s Shack': '风暴山丘，战争大师小屋以北',
  'Wailing Dunes, near the battlefield': '哀嚎沙丘，战场附近',
  'South of the Carian Study Hall': '卡利亚书库以南',
  'Use an Oil Pot on him, then strike him.': '对他使用油壶，然后攻击他。',
  'Lava lake past the Magma Wyrm at Fort Laiedd':
    '莱德要塞熔岩土龙之后的熔岩湖',
  'Fire Giant arena, Mountaintops of the Giants': '火焰巨人场地，巨人山顶',
  'Take the innards to Jar-Bairn in Jarburg.': '把内容物带给壶村的壶崽。',
  'A jovial warrior jar, forever stuck in holes, out to grow stronger through great battles.':
    '一位开朗的战士壶，总卡在洞里，想靠大战变得更强。',
  'Triumphant Delight, Exalted Flesh and his early dialogue':
    '胜利的喜悦、尊贵血肉，以及他早期的对话',
  'His festival dialogue': '他祭典期间的对话',
  'Exalted Flesh and his Liurnia dialogue': '尊贵血肉，以及他在利耶尼亚的对话',
  'Alexander’s help (and dialogue) against the Fire Giant':
    '亚历山大对抗火焰巨人的助战（及其对话）',
  'Alexander as an ally against the Fire Giant': '亚历山大作为盟友对抗火焰巨人',
  'Hit Alexander out of his hole in Stormhill':
    '把亚历山大从风暴山丘的洞里打出来',
  'Talk to him for his thanks': '与他交谈接受他的谢意',
  'Talk to him again in Gael Tunnel': '在盖尔隧道再与他交谈',
  'Talk to Alexander at the Radahn Festival': '在拉塔恩祭典与亚历山大交谈',
  'Talk to him in the Wailing Dunes after Radahn falls':
    '拉塔恩陨落后，在哀嚎沙丘与他交谈',
  'Oil him up and break him free south of the Carian Study Hall':
    '给他上油，在卡利亚书库以南把他救出来',
  'Free him from the lava on Mt. Gelmir': '把他从盖尔米尔山的熔岩中救出来',
  'Summon Alexander against the Fire Giant': '召唤亚历山大对抗火焰巨人',
  'Meet him in Crumbling Farum Azula and accept his duel':
    '在崩毁的亚兹拉法姆与他相遇，接受决斗',
  'Hear his last words after the duel': '决斗后听他最后的遗言',
  'Free Alexander before the festival': '在祭典前把亚历山大救出来',
  'Alexander at the Radahn Festival': '拉塔恩祭典上的亚历山大',
  'Free Alexander from a hole in Liurnia': '把亚历山大从利耶尼亚的洞里救出来',
  'Fight the Fire Giant with Alexander': '与亚历山大一起对抗火焰巨人',
  'Ansbach has moved to the Storehouse (enter the Specimen Storehouse)':
    '安帕赫已迁往保管库（进入物种保管库）',
  'Hear Freyja out on the Storehouse’s seventh floor':
    '在保管库七楼听弗蕾亚说完',
  'Deliver the Letter for Freyja': '为弗蕾亚送信',
  'See the cross here, then talk to him at Main Gate Cross':
    '在这里看过十字架，然后去正门十字路与他交谈',
  'Siding with Leda here kills him and ends his questline.':
    '在这里站在蕾妲一边会杀死他，并终结他的任务线。',
  'Enir-Ilim': '艾尼尔·伊利姆',
  'He dies after the fight; his gifts lie with his body.':
    '战斗后他会死；他的赠礼留在他尸体旁。',
  'Mohg’s former retainer, a scholar of Miquella’s golden crosses who distrusts Leda’s crusade.':
    '蒙格旧日的随从，研究米凯拉金色十字架的学者，不信任蕾妲的十字军。',
  'His thoughts on the crosses': '他对十字架的看法',
  'His reaction to Freyja’s answer': '他对弗蕾亚回答的反应',
  'Ansbach’s help against Miquella’s Faithful and Radahn':
    '安帕赫对抗米凯拉的信徒与拉塔恩的助战',
  'Meet Sir Ansbach at Main Gate Cross': '在正门十字与安帕赫爵士相遇',
  'Find the cross at Belurat, Tower Settlement, then talk to him':
    '在贝鲁拉特塔楼聚落找到十字架，然后与他交谈',
  'Find the cross at the Cerulean Coast, then talk to him':
    '在蔚蓝海岸找到十字架，然后与他交谈',
  'Once Miquella’s charm breaks, talk to him at Main Gate Cross':
    '米凯拉的魅惑解除后，在正门十字与他交谈',
  'Talk to him in the Shadow Keep’s Specimen Storehouse, first floor':
    '在幽影城物种保管库一楼与他交谈',
  'Ask him for help on Freyja’s behalf': '代弗蕾亚向他求助',
  'Find the Secret Rite Scroll on the Storehouse’s fourth floor':
    '在保管库四楼找到秘密仪式卷轴',
  'Give him the Secret Rite Scroll: Letter for Freyja':
    '把秘密仪式卷轴交给他：给弗蕾亚的信',
  'Pass on Freyja’s answer to him': '把弗蕾亚的回答转告他',
  'Keep Leda from getting him: in the Storehouse, help Ansbach or ignore both signs':
    '别让蕾妲得手：在保管库帮助安帕赫，或两边都不理会',
  'Summon Ansbach against Miquella’s Faithful and Promised Consort Radahn':
    '召唤安帕赫对抗米凯拉的信徒与「约定的妃子」拉塔恩',
  'Talk to him at the top of the lift past the Cleansing Chamber Anteroom':
    '在净化室前厅之后的升降机顶端与他交谈',
  'After Promised Consort Radahn falls, claim Ansbach’s parting gifts':
    '「约定的妃子」拉塔恩倒下后，领取安帕赫的临别赠礼',
  'Tell him about Miquella’s crosses': '告诉他米凯拉的十字架',
  'Freyja’s answer': '弗蕾亚的回答',
  'Fight alongside Ansbach in Enir-Ilim': '在艾尼尔·伊利姆与安帕赫并肩作战',
  'Join the Volcano Manor': '加入火山官邸',
  'Complete Tanith’s first contract': '完成塔妮丝的第一次契约',
  'Complete Tanith’s second contract': '完成塔妮丝的第二次契约',
  'Red invasion sign in Leyndell’s Fortified Manor, first floor':
    '王城「强化宅邸」一楼的红色入侵标记',
  'If he has left the Manor first, the reward is left behind for you to find.':
    '若他已先离开官邸，奖励会留在原地等你来取。',
  'Crumbling Farum Azula, before the Godskin Duo':
    '崩毁的亚兹拉法姆，神皮双人组之前',
  'A sworn knight of the Volcano Manor who turns against the Greater Will — and you.':
    '火山官邸立誓的骑士，后来反叛无上意志——也反叛你。',
  'His Warmaster’s Shack conversation and Ash of War shop':
    '他在战争大师小屋的对话与战灰商店',
  'Raging Wolf set and Gelmir’s Fury': '怒狼套装与盖尔米尔的狂怒',
  'His help against the Godskin Duo': '他对抗神皮双人组的助战',
  'Bernahl as a summon against the Godskin Duo': '贝纳尔作为助战对抗神皮双人组',
  'Meet Bernahl at the Warmaster’s Shack': '在战争大师小屋与贝纳尔相遇',
  'Talk to Bernahl in the Volcano Manor drawing room':
    '在火山官邸客厅与贝纳尔交谈',
  'After your first contract, talk to him again':
    '完成第一次契约后，再与他交谈',
  'After your second contract, take the Letter to Bernahl':
    '完成第二次契约后，取走给贝纳尔的信',
  'Invade and kill Vargram and Errant Sorcerer Wilhelm':
    '入侵并杀死瓦尔格拉姆与流浪魔法师威廉',
  'Report back to Bernahl for Gelmir’s Fury':
    '向贝纳尔复命，取得盖尔米尔的狂怒',
  'Talk to Bernahl after Rykard falls': '拉卡德倒下后与贝纳尔交谈',
  'Summon Bernahl against the Godskin Duo': '召唤贝纳尔对抗神皮双人组',
  'Survive Bernahl’s invasion in Crumbling Farum Azula and defeat him':
    '在崩毁的亚兹拉法姆挺过贝纳尔的入侵并击败他',
  'Bernahl at the Warmaster’s Shack': '战争大师小屋的贝纳尔',
  'Bernahl’s contract: Vargram and Wilhelm': '贝纳尔的契约：瓦尔格拉姆与威廉',
  'Bernahl as an ally': '作为盟友的贝纳尔',
  'Defeat the Godskin Duo in Crumbling Farum Azula':
    '在崩毁的亚兹拉法姆击败神皮双人组',
  'Enter Ranni’s service': '加入菈妮的麾下',
  'Ranni has withdrawn to rest': '菈妮已隐去休息',
  'Iji has sealed Blaidd in the evergaol': '伊吉已把布莱泽封印在监牢里',
  'Find Ranni’s Dark Moon Ring': '找到菈妮的暗月戒指',
  'Follow the howl in Mistwood and answer with Finger Snap (from Kalé). Missed that, he’s at Redmane Castle during the festival.':
    '跟着雾林里的狼嚎走，用响指（卡雷处获得）回应。若错过，他会在祭典期间出现在红狮子城。',
  'Forlorn Hound Evergaol, Limgrave': '荒废猎犬监牢，宁姆格福',
  'Talk twice: he asks you to tell Iji that Blaidd sent you.':
    '对话两次：他会请你转告伊吉，是布莱泽让你来的。',
  'Wailing Dunes, below Redmane Castle': '哀嚎沙丘，红狮子城下方',
  'Fetching the Fingerslayer Blade or Iji’s post-Radahn talk seals him away first.':
    '取回弑神之刃，或伊吉在拉塔恩战后的那番话，都会先让他被封起来。',
  'Ranni’s loyal half-wolf shadow, who hunts with you in Limgrave and Caelid until the fate written for him catches up.':
    '菈妮忠诚的半狼影子，与你在宁姆格福和盖利德并肩狩猎，直到命中注定的结局降临。',
  'Somber Smithing Stone [2] and Blaidd’s word to Iji (the Carian Filigreed Crest in Iji’s shop)':
    '暗色锻造石[2]与布莱泽给伊吉带的话（伊吉店里的卡利亚金银丝纹章）',
  'Blaidd’s talks at Ranni’s Rise and Siofra River (dialogue only, no item)':
    '布莱泽在菈妮魔法师塔与希芙拉河的对话（仅对话，无物品）',
  'Blaidd’s summon against Radahn (no item)':
    '布莱泽对抗拉塔恩的助战（无物品）',
  'Blaidd’s talk at the Wailing Dunes (dialogue only, no item)':
    '布莱泽在哀嚎沙丘的对话（仅对话，无物品）',
  'Blaidd’s last sane conversations (dialogue only, no item)':
    '布莱泽最后清醒时的对话（仅对话，无物品）',
  'Carian Filigreed Crest in Iji’s shop (say Blaidd sent you)':
    '伊吉店里的卡利亚金银丝纹章（说是布莱泽让你来的）',
  'Blaidd’s summon sign for the Radahn fight': '布莱泽在拉塔恩战中的助战标记',
  'Meet Blaidd': '与布莱泽相遇',
  'Summon Blaidd and defeat Darriwil in the Forlorn Hound Evergaol':
    '召唤布莱泽，在荒废猎犬监牢击败达瑞威尔',
  'Talk to Blaidd outside the evergaol': '在监牢外与布莱泽交谈',
  'Talk to Blaidd’s spirit at Ranni’s Rise': '在菈妮魔法师塔与布莱泽的亡魂交谈',
  'Find Blaidd by the Siofra River': '在希芙拉河找到布莱泽',
  'Hear from Blaidd about the Radahn Festival': '从布莱泽处得知拉塔恩祭典',
  'Talk to Blaidd at Redmane Castle': '在红狮子城与布莱泽交谈',
  'Talk to Blaidd on the Wailing Dunes': '在哀嚎沙丘与布莱泽交谈',
  'Find Blaidd sealed in the evergaol and talk':
    '在监牢里找到被封印的布莱泽并交谈',
  'Free Blaidd and talk to him again': '解开布莱泽的封印，再与他交谈',
  'Put down the maddened Blaidd at Ranni’s Rise':
    '在菈妮魔法师塔击败发狂的布莱泽',
  'Hunt Darriwil with Blaidd': '与布莱泽一同猎杀达瑞威尔',
  'Blaidd as Ranni’s retainer': '作为菈妮随从的布莱泽',
  'Blaidd at the Radahn Festival': '拉塔恩祭典上的布莱泽',
  'Blaidd after Radahn': '拉塔恩之后的布莱泽',
  'Blaidd sealed in the Forlorn Hound Evergaol': '布莱泽被封印在荒废猎犬监牢',
  'Defeat Bloodhound Knight Darriwil in the Forlorn Hound Evergaol':
    '在荒废猎犬监牢击败血猎犬骑士达瑞威尔',
  'Find the “You’re beautiful” Prattling Pate in the Hermit Village on Mt. Gelmir':
    '在盖尔米尔山的隐者村找到「你真美」的唠叨壶嘴',
  'A bush on the coast near the Coastal Cave': '海岸洞穴附近的一丛灌木',
  'He can take it at any of his stops. Let him call you his lord for the gesture.':
    '他在任何停留点都会收下。让他称你为领主即可获得手势。',
  'A demi-human seamster hiding as a bush in Limgrave who tailors your armor and longs to be beautiful.':
    '宁姆格福伪装成一丛灌木的亚人裁缝，为你改甲，也渴望变得美丽。',
  'His conversations at Lake-Facing Cliffs, East Raya Lucaria Gate and Altus':
    '他在临湖悬崖、雷亚卢卡利亚东门与亚坛高原的对话',
  'Boc’s free armor alterations at Sites of Grace':
    '波克在赐福处提供的免费改甲',
  'Boc can alter the demigods’ legendary armor':
    '波克可以为半神们的传说护甲改型',
  'Strike the talking bush in Limgrave and hear Boc out':
    '攻击宁姆格福那丛会说话的灌木，听波克说完',
  'Find Boc collapsed inside the Coastal Cave': '在海岸洞穴内找到倒下的波克',
  'Defeat the Demi-Human Chiefs in the Coastal Cave': '在海岸洞穴击败亚人首领',
  'Give Boc back his sewing needle: he starts altering armor':
    '把缝衣针还给波克：他开始为你改甲',
  'Talk to Boc at the Lake-Facing Cliffs grace': '在临湖悬崖赐福旁与波克交谈',
  'Talk to Boc at the East Raya Lucaria Gate grace':
    '在雷亚卢卡利亚东门赐福旁与波克交谈',
  'Talk to Boc at the Altus Highway Junction grace':
    '在亚坛大道路口赐福旁与波克交谈',
  'Talk to Boc at the East Capital Rampart in Leyndell':
    '在王城东城墙与波克交谈',
  'Give Boc the Gold Sewing Needle from the Church of Vows':
    '把誓约教堂的金缝针交给波克',
  'Use the pate in front of Boc': '在波克面前使用头饰',
  'Give Boc a Larval Tear': '给波克一颗幼虫之泪',
  'Find Boc beside Rennala in the Grand Library':
    '在大图书馆蕾娜菈身旁找到波克',
  'Ease Boc’s worry about his looks': '打消波克对外貌的担忧',
  'Tell him he’s beautiful with the Prattling Pate':
    '用唠叨壶嘴告诉他「你真美」',
  'Give him a Larval Tear to be reborn': '给他一颗幼虫之泪让他重生',
  'Visit Boc on his travels through Liurnia and Altus':
    '在利耶尼亚与亚坛的旅途中探访波克',
  'Light the East Capital Rampart grace in Leyndell':
    '在王城点亮「东城墙」赐福',
  'Boggart has moved to the outer moat (rest after buying prawns)':
    '波格特已迁往外护城河（买完虾后休息）',
  'Free the Dung Eater from his cell': '把食粪者从牢房里放出来',
  'Only offered once you’ve met Rya.': '只有见过蕾亚后才会提出。',
  'This is what later moves him to Leyndell (and puts him in the Dung Eater’s path).':
    '正是这一步后来让他前往王城（并让他落入食粪者之手）。',
  'A hulking ex-convict who boils prawns in Liurnia, and later crab by the capital’s moat.':
    '一个魁梧的前科犯，在利耶尼亚煮虾，后来在王城护城河煮蟹。',
  'Rya’s Necklace (for Rya’s questline)': '蕾亚的项链（蕾亚任务线）',
  'His help against Magma Wyrm Makar': '他对抗熔岩土龙玛卡尔的助战',
  'A Seedbed Curse, Blackguard’s Bell Bearing, his Iron Ball and Iron Mask':
    '一枚苗床诅咒、恶徒的铃珠、他的铁球与铁面具',
  'Boggart’s shop: Boiled Prawn': '波格特的商店：水煮虾',
  'Boggart as a summon against Magma Wyrm Makar':
    '波格特作为助战对抗熔岩土龙玛卡尔',
  'Boggart’s shop at the moat: Boiled Crab': '护城河旁波格特的商店：水煮蟹',
  'Meet Boggart at the Boilprawn Shack': '在煮虾小屋与波格特相遇',
  'Buy Rya’s Necklace from him': '从他处买回蕾亚的项链',
  'Buy Boiled Prawns from him': '从他处购买水煮虾',
  'Summon him against Magma Wyrm Makar': '召唤他对抗熔岩土龙玛卡尔',
  'Talk to him at the outer moat below the capital':
    '在王城下方的外护城河与他交谈',
  'Hear all his warnings about the Dung Eater': '听完他关于食粪者的所有警告',
  'Talk to the wounded Boggart; the Dung Eater invades':
    '与受伤的波格特交谈；食粪者会入侵',
  'Loot his body by the crab pot': '在蟹锅旁搜刮他的尸体',
  'Buy back Rya’s necklace': '买回蕾亚的项链',
  'Fight Magma Wyrm Makar with Boggart': '与波格特一起对抗熔岩土龙玛卡尔',
  'Take what Boggart left': '取走波格特留下的东西',
  'Hold two Great Runes and enter Leyndell': '持有两枚大卢恩并进入王城',
  'Reload the area after taking the Mending Rune': '取得修复卢恩后重载该区域',
  'The new Talk option appears once you have reached the Altus Plateau.':
    '抵达亚坛高原后会出现新的「交谈」选项。',
  'Reached through the waygate beside the grace.': '通过赐福旁的传送门抵达。',
  'Afterwards the pair head for Leyndell.': '之后两人会前往王城。',
  'Leyndell, Royal Capital: outside the Royal Colosseum':
    '王城罗德尔：王立斗技场外',
  'Hand it to Corhyn (or Miriel) to buy Law of Regression.':
    '把它交给柯林（或米利尔）才能购买「回归性原理」。',
  'Leyndell: Goldmask beside the colosseum': '王城：斗技场旁的金面具',
  'Leyndell: beside the colosseum': '王城：斗技场旁',
  'Exhaust Corhyn’s dialogue here.': '在这里把柯林的对话说尽。',
  'Corhyn dies once you reload the area.': '你重载该区域后柯林就会死。',
  'A Roundtable priest who follows the silent Goldmask in search of a flawless Golden Order.':
    '圆桌厅堂的神职者，追随沉默的金面具，寻找完美无瑕的黄金律法。',
  'Corhyn’s Bell Bearing, Flail and robe; Goldmask’s rags, bracelets and waistwrap':
    '柯林的铃珠、连枷与长袍；金面具的破布、手环与腰布',
  'Corhyn’s incantation shop': '柯林的祷告商店',
  'Law of Regression in Corhyn’s shop, once you hand him the book':
    '把书交给柯林后，他店里会出售「回归性原理」',
  'Immutable Shield in Corhyn’s shop': '柯林店里的「不变之盾」',
  'The Age of Order ending': '「律法时代」结局',
  'Meet Brother Corhyn at Roundtable Hold': '在圆桌厅堂与柯林修士相遇',
  'Hear Corhyn out: he means to leave and find Goldmask':
    '听柯林说完：他打算离开去寻找金面具',
  'Talk to Corhyn north of the Altus Highway Junction':
    '在亚坛大道路口以北与柯林交谈',
  'Find Goldmask on the northern stretch of the Forest-Spanning Greatbridge':
    '在横跨森林大桥的北段找到金面具',
  'Tell Corhyn where Goldmask is': '告诉柯林金面具的位置',
  'Talk to Corhyn beside Goldmask on the Greatbridge':
    '在大桥上金面具身旁与柯林交谈',
  'Talk to Corhyn near the Leyndell colosseum': '在王城斗技场附近与柯林交谈',
  'Take the Golden Order Principia from the rafters above the Erdtree Sanctuary':
    '从黄金树圣域上方的梁上取得黄金律法原典',
  'Cast Law of Regression before Radagon’s statue outside the Sanctuary':
    '在圣域外拉达冈的雕像前施放回归性原理',
  'Tell Goldmask the answer: Golden Order Totality gesture':
    '告诉金面具答案：「黄金律法全貌」手势',
  'Talk to Corhyn again: Immutable Shield for sale':
    '再与柯林交谈：「不变之盾」开售',
  'Talk to Corhyn and Goldmask on the bridge south of the Stargazers’ Ruins':
    '在观星者遗迹以南的桥上与柯林和金面具交谈',
  'Find Goldmask’s body in the Capital of Ash: Mending Rune of Perfect Order':
    '在灰烬之都找到金面具的遗体：完美律法的修复卢恩',
  'Loot Corhyn’s and Goldmask’s remains': '搜刮柯林与金面具的遗骸',
  'Collect what Corhyn and Goldmask left behind': '收集柯林与金面具留下的东西',
  'D has died (hand him Fia’s Weathered Dagger)':
    'D 已死（把菲雅的风化匕首交给他）',
  'Fia has killed D (handing it over sooner makes his twin hostile)':
    '菲雅已杀死 D（提前交给他会让他的双胞胎弟弟敌对）',
  'Defeat Lichdragon Fortissax and take Fia’s Mending Rune':
    '击败巫妖龙福蒂斯萨克斯，取得菲雅的修复卢恩',
  'Down the corridor past the Great Waterfall Basin grace.':
    '沿大瀑布水盆赐福后的走廊向下。',
  'Only hand it to his twin after Fia has killed D: otherwise he turns on you.':
    '只有在菲雅杀死 D 之后才交给他的弟弟，否则他会攻击你。',
  'D’s twin, who shares his brother’s armor and comes to see Fia’s work through.':
    'D 的双胞胎弟弟，与哥哥共用一套护甲，并来见证菲雅的作为。',
  'His help against the Valiant Gargoyles': '他对抗英灵石像鬼的助战',
  'Inseparable Sword and the Twinned set': '不分离之剑与双子套装',
  'D’s twin as a summon against the Valiant Gargoyles':
    'D 的双胞胎弟弟作为助战对抗英灵石像鬼',
  'Find D’s twin sitting in the Siofra Aqueduct':
    '在希芙拉导水渠找到坐着的 D 的双胞胎弟弟',
  'Take D’s armor from his body at Roundtable Hold':
    '从圆桌厅堂他的遗体上取下 D 的护甲',
  'Give D’s twin the Twinned armor': '把双子护甲交给 D 的双胞胎弟弟',
  'Summon him against the Valiant Gargoyles': '召唤他对抗英灵石像鬼',
  'Talk to him by Fia’s body in the Deeproot Depths':
    '在深根底层菲雅的遗体旁与他交谈',
  'Rest, then pick up the Inseparable Sword and Twinned set':
    '休息后拾取不分离之剑与双子套装',
  'Fight the Valiant Gargoyles with D’s twin':
    '与 D 的双胞胎弟弟一起对抗英灵石像鬼',
  'Collect what he leaves behind': '收集他留下的东西',
  'Defeat the Valiant Gargoyles': '击败英灵石像鬼',
  'Carry a Deathroot (the Tibia Mariner at Summonwater Village drops one)':
    '携带一根死根（召唤水村的胫骨水手会掉落一根）',
  'D has moved to Roundtable Hold (show him a Deathroot, or press on into the Lands Between)':
    'D 已迁往圆桌厅堂（给他看死根，或继续深入交界地）',
  'Meet Gurranq at the Bestial Sanctum': '在兽之圣所与古兰格相遇',
  'Get the Weathered Dagger from Fia': '从菲雅处取得风化匕首',
  'D has died': 'D 已死',
  'Also possible at Roundtable Hold if he has moved there.':
    '若他已迁往圆桌厅堂，也可在那里进行。',
  'Burning the Erdtree also gets D killed, off-screen.':
    '烧毁黄金树也会在画面外导致 D 死亡。',
  'A hunter of the Golden Order who stalks those who died twice, and who trusts the Tarnished with Fia’s dagger.':
    '追猎「死过两次者」的黄金律法猎人，也是把菲雅的匕首托付给褪色者的人。',
  'His Limgrave conversations': '他在宁姆格福的对话',
  'D’s introduction to Gurranq (Bestial Sanctum marked on the map)':
    'D 对古兰格的介绍（地图上标出兽之圣所）',
  'His words about Rogier': '他关于罗杰尔的话',
  'The Bestial Sanctum marked on your map': '地图上标出的兽之圣所',
  'D’s shop: the Litany of Proper Death and Order’s Blade incantations':
    'D 的商店：「正当死亡的祷词」与「律法之刃」祷告',
  'Meet D outside Summonwater Village': '在召唤水村外与 D 相遇',
  'Show D the Deathroot and agree to carry them to Gurranq':
    '给 D 看死根，答应替他送到古兰格处',
  'Talk to D at Roundtable Hold': '在圆桌厅堂与 D 交谈',
  'Tell D you have met Gurranq': '告诉 D 你已见过古兰格',
  'Ask D about Rogier': '向 D 询问罗杰尔',
  'Give D the Weathered Dagger from Fia': '把菲雅的风化匕首交给 D',
  'Rest, then take D’s armor from his body in the back room':
    '休息后从后屋他的遗体上取下 D 的护甲',
  'Meet D in Limgrave': '在宁姆格福与 D 相遇',
  'Show D a Deathroot': '给 D 看一根死根',
  'Leda can point you to him too.': '蕾妲也能为你指出他的位置。',
  'Enir-Ilim, the Miquella’s Faithful fight': '艾尼尔·伊利姆，米凯拉的信徒之战',
  'Enir-Ilim after the fight (the community chart places it near Recluses’ River Downstream)':
    '战斗后的艾尼尔·伊利姆（社区地图把它标在隐者河下游附近）',
  'A wandering monk of the Dryleaf school who answers a challenge to a fair duel.':
    '枯叶流的云游僧，接受挑战与你公平决斗。',
  'Dane’s help against Romina': '丹恩对抗罗米娜的助战',
  'Dryleaf Robe, Dryleaf Arm Wraps and Dryleaf Cuissardes':
    '枯叶长袍、枯叶臂缠与枯叶护腿',
  'Dane’s Footwork': '丹恩的步法',
  'Dane’s summon sign for Romina, Saint of the Bud':
    '丹恩对抗花蕾圣女罗米娜的助战标记',
  'Pick up the Monk’s Missive at Highroad Cross to learn May the Best Win':
    '在大道十字拾取僧人书信，学会「愿最强者胜」',
  'Find Dane at the Moorth Ruins': '在穆斯遗迹找到丹恩',
  'Perform May the Best Win in front of him and win the duel':
    '在他面前做「愿最强者胜」手势，并赢下决斗',
  'Summon Dane to fight Romina, Saint of the Bud': '召唤丹恩对抗花蕾圣女罗米娜',
  'Find the rest of his Dryleaf set downstream on Recluses’ River':
    '在隐者河下游找到他枯叶套装的其余部分',
  'Face Dane among Leda’s allies in Enir-Ilim':
    '在艾尼尔·伊利姆直面蕾妲盟友中的丹恩',
  'Take Dane’s Footwork from his body': '从他身上取走丹恩的步法',
  'Fight Romina alongside Dane': '与丹恩一同对抗罗米娜',
  'Dane’s Dryleaf set': '丹恩的枯叶套装',
  'The rest of Dane’s gear': '丹恩装备的其余部分',
  'Complete Tanith’s second contract, or defeat Rykard':
    '完成塔妮丝的第二次契约，或击败拉卡德',
  'On a sunken rooftop west of the grace': '赐福西侧一处下沉的屋顶上',
  'He leaves for the Volcano Manor after you rest.':
    '你休息后他会前往火山官邸。',
  'A House Hoslow noble, hopeless with a whip, who finds his purpose among the living jars.':
    '霍斯劳家族的贵族，鞭子使得一塌糊涂，在活壶之间找到了自己的意义。',
  'Meet Diallos at Roundtable Hold': '在圆桌厅堂与迪亚罗斯相遇',
  'Find Diallos mourning his servant near Academy Gate Town':
    '在学院镇附近找到为仆人哀悼的迪亚罗斯',
  'Talk to him back at Roundtable Hold': '回到圆桌厅堂与他交谈',
  'Talk to Diallos in the Volcano Manor drawing room':
    '在火山官邸客厅与迪亚罗斯交谈',
  'Watch him leave the Manor': '目送他离开官邸',
  'Find Diallos caring for the living jars in Jarburg':
    '在壶村找到照料活壶的迪亚罗斯',
  'Pass time, then find him wounded in Jarburg and hear his last words':
    '打发时间后，在壶村找到受伤的他，听他最后的遗言',
  'Accept Seluvis’s Potion from Seluvis': '从赛尔维斯处接受他的药',
  'Carry five Seedbed Curses (fewer if some are already planted)':
    '携带五枚苗床诅咒（若已种下一些则更少）',
  'Volcano Manor, Leyndell (two), Elphael (two), or Boggart’s body':
    '火山官邸、王城（两个）、艾尔法艾尔（两个），或波格特的尸体',
  'His cell is in the Subterranean Shunning-Grounds.':
    '他的牢房在地底避人坑道里。',
  'If Boggart is at the moat, the invasion follows his dying words.':
    '若波格特在护城河，这场入侵会随着他的遗言发生。',
  'His body is now back in its cell.': '他的身体现在回到了牢房。',
  'Six exist: Volcano Manor, Leyndell (two), Elphael (two), and Boggart’s body.':
    '共有六个：火山官邸、王城（两个）、艾尔法艾尔（两个），以及波格特的尸体上。',
  'Two cutscenes play; after the second he dies.':
    '会播放两段过场；第二段后他死去。',
  'A loathsome Roundtable guest who defiles the dead with his curse, and asks you to free his body from its cell.':
    '圆桌厅堂里令人厌恶的客人，以诅咒亵渎死者，并请你把他的身体从牢房中解放。',
  'The Omen set (helm, armor, gauntlets, greaves)':
    '恶兆套装（头盔、铠甲、手甲、腿甲）',
  'The Dung Eater Puppet in Seluvis’s shop': '赛尔维斯店里的「食粪者」人偶',
  'The Blessing of Despair ending': '「绝望的祝福」结局',
  'Talk to the Dung Eater at Roundtable Hold': '在圆桌厅堂与食粪者交谈',
  'Find a Seedbed Curse': '找到一枚苗床诅咒',
  'Talk to him again to receive the Sewer-Gaol Key':
    '再与他交谈，取得下水道牢房钥匙',
  'Open his cell beneath Leyndell and tell him to leave':
    '打开王城下他的牢房，让他离开',
  'Defeat the Dung Eater when he invades at the outer moat':
    '食粪者在外护城河入侵时击败他',
  'Find what he left in his Roundtable Hold room':
    '找到他留在圆桌厅堂房间里的东西',
  'Give his body Seluvis’s Potion': '给他的身体灌下赛尔维斯的药',
  'Collect five Seedbed Curses': '收集五枚苗床诅咒',
  'Use the curses on his body in the cell': '在牢房里对他身上使用诅咒',
  'Take the Mending Rune of the Fell Curse': '取得堕落诅咒的修复卢恩',
  'Rest, then take his armor from the cell': '休息后，从牢房取走他的护甲',
  'Decide what to do with his body in the cell': '决定如何处置牢房里他的身体',
  'Feed him Seluvis’s Potion': '给他灌下赛尔维斯的药',
  'Plant Seedbed Curses in his body': '在他体内种下苗床诅咒',
  'Loot his body': '搜刮他的尸体',
  'Agree to carry Irina’s letter': '答应替伊蕾娜送信',
  'Irina has been killed': '伊蕾娜已被杀害',
  'Edgar has turned to vengeance (talk to him at Irina’s body, or give Hyetta a grape)':
    '埃德加已转向复仇（在伊蕾娜的遗体旁与他交谈，或给海妲一颗葡萄）',
  'Castle Morne, the plaza before the Grafted Blade':
    '摩恩城，接肢大剑前的广场',
  'He drops a Shabriri Grape for Hyetta. Reload the area if it isn’t on the ground.':
    '他会掉落一颗沙布利里葡萄给海妲。若地上没有，重载该区域。',
  'The castellan holding Castle Morne, who turns to vengeance after his daughter Irina dies.':
    '摩恩城的城主，女儿伊蕾娜死后转而复仇。',
  'Edgar as a summon against the Leonine Misbegotten, and his farewell at Irina’s body':
    '埃德加作为助战对抗狮头混种，以及在伊蕾娜遗体旁的诀别',
  'Edgar as a summon against the Leonine Misbegotten':
    '埃德加作为助战对抗狮头混种',
  'Meet Edgar on the walls of Castle Morne': '在摩恩城城墙与埃德加相遇',
  'Give him Irina’s letter': '把伊蕾娜的信交给他',
  'Defeat the Leonine Misbegotten (his summon sign is outside the arena)':
    '击败狮头混种（他的助战标记在场地外）',
  'Talk to him on the walls again': '再次在城墙上与他交谈',
  'Find him kneeling by Irina’s body and talk to him':
    '在伊蕾娜遗体旁找到跪着的他并交谈',
  'Defeat Edgar the Revenger when he invades at Revenger’s Shack':
    '复仇者埃德加在复仇者小屋入侵时击败他',
  'Help Edgar at Castle Morne and bring him to Irina':
    '在摩恩城帮助埃德加，把他带到伊蕾娜身边',
  'Ask Rogier about the Night of the Black Knives': '向罗杰尔询问黑刀之夜',
  'Fia has left Roundtable Hold (hand D her dagger, or burn the Erdtree)':
    '菲雅已离开圆桌厅堂（把匕首交给 D，或烧毁黄金树）',
  'Claim the Cursemark of Death atop the Divine Tower of Liurnia (Ranni’s questline)':
    '在利耶尼亚神授塔顶取得死亡咒印（菈妮任务线）',
  'She hands over another Baldachin’s Blessing whenever you hold none.':
    '只要你身上一份都没有，她就会再给你一份巴尔达钦的祝福。',
  'Rest afterwards: D is found dead in the Hold’s back room.':
    '之后休息：D 被发现死在圆桌厅堂的后屋。',
  'She then leaves the Hold.': '之后她会离开圆桌厅堂。',
  'If you cleared the arena before she arrived, just rest: she moves beside Godwyn.':
    '若在她到来前清空了场地，只需休息：她会移到葛德文身旁。',
  'She falls asleep. Examine her to enter the Deathbed Dream.':
    '她陷入沉睡。调查她以进入临终之梦。',
  'A Roundtable companion who embraces the Tarnished, and who means to lie beside the dead god Godwyn.':
    '圆桌厅堂的同伴，拥抱褪色者，也想与死去的葛德文同眠。',
  'Baldachin’s Blessing, the Weathered Dagger and her Roundtable Hold conversations':
    '巴尔达钦的祝福、风化匕首，以及她在圆桌厅堂的对话',
  'Her account of the Deathbed Companions': '她关于临终伴侣的叙述',
  'Knifeprint Clue': '刀印的线索',
  'Fia’s Hood and Fia’s Robe': '菲雅的头罩与菲雅的长袍',
  'The Age of the Duskborn ending': '「暮色诞生」结局',
  'Meet Fia at Roundtable Hold and let her hold you':
    '在圆桌厅堂与菲雅相遇，让她拥抱你',
  'Let her hold you again and talk in secret': '让她再次拥抱你，并在暗中交谈',
  'After Rogier tells you of the Black Knives, ask Fia about them':
    '罗杰尔讲述黑刀之事后，向菲雅询问',
  'Ask Fia for a favor and take her dagger': '向菲雅请求一件事，取得她的匕首',
  'Hand the Weathered Dagger to D': '把风化匕首交给 D',
  'Talk to Fia where she stands over D’s body': '在菲雅站在 D 遗体旁处与她交谈',
  'Defeat Fia’s Champions in the Deeproot Depths': '在深根底层击败菲雅的勇士',
  'Talk to Fia beside Godwyn and let her hold you':
    '在葛德文身旁与菲雅交谈，让她拥抱你',
  'Obtain the Cursemark of Death': '取得死亡咒印',
  'Give Fia the Cursemark of Death': '把死亡咒印交给菲雅',
  'Talk to her about lying with Godwyn': '与她谈与葛德文同眠之事',
  'Hear her farewell, then rest': '听她道别，然后休息',
  'Enter her dream and defeat Lichdragon Fortissax':
    '进入她的梦境，击败巫妖龙福蒂斯萨克斯',
  'Take the Mending Rune of the Death-Prince from her':
    '从她处取得死王子的修复卢恩',
  'Rest, then take Fia’s set from beside her body':
    '休息后，从她遗体旁取走菲雅的套装',
  'Fia at Roundtable Hold': '圆桌厅堂的菲雅',
  'Talk to Fia in secret': '与菲雅私下交谈',
  'Ask Fia about the Black Knives': '向菲雅询问黑刀',
  'Collect Fia’s clothes': '收集菲雅的衣物',
  'Freyja has moved to the Storehouse (enter the Specimen Storehouse)':
    '弗蕾亚已迁往保管库（进入物种保管库）',
  'Get the Letter for Freyja from Ansbach': '从安帕赫处取得给弗蕾亚的信',
  'Rauh Base': '劳赫基地',
  'Enir-Ilim, the Miquella’s Faithful arena': '艾尼尔·伊利姆，米凯拉的信徒场地',
  'A Redmane knight searching the Land of Shadow for a way to bring Radahn back.':
    '一位红狮子骑士，在幽影地寻找让拉塔恩归来的方法。',
  'Freyja’s help against the Dancing Lion and Rugalea':
    '弗蕾亚对抗舞狮与鲁加莱亚的助战',
  'Freyja’s help against the Golden Hippopotamus': '弗蕾亚对抗黄金河马的助战',
  'Freyja’s Greatsword and her armor set': '弗蕾亚的大剑与她的护甲套装',
  'Meet Redmane Freyja at Three-Path Cross': '在三岔路与红狮子弗蕾亚相遇',
  'Summon her to fight the Divine Beast Dancing Lion': '召唤她对抗神兽舞狮',
  'Talk to her again at Three-Path Cross': '在三岔路再与她交谈',
  'Summon her to fight Rugalea the Great Red Bear': '召唤她对抗大赤熊鲁加莱亚',
  'Once Miquella’s charm breaks, talk to her at Three-Path Cross':
    '米凯拉的魅惑解除后，在三岔路与她交谈',
  'Summon her to fight the Golden Hippopotamus': '召唤她对抗黄金河马',
  'Talk to her on the Storehouse’s seventh floor and hear what she wants to ask Ansbach':
    '在保管库七楼与她交谈，听她想问安帕赫什么',
  'Bring her Ansbach’s Letter for Freyja: Golden Lion Shield':
    '把安帕赫给弗蕾亚的信带给她：黄金狮子盾',
  'Face Freyja among Leda’s allies in Enir-Ilim':
    '在艾尼尔·伊利姆直面蕾妲盟友中的弗蕾亚',
  'Take her greatsword and armor from where she fell':
    '在她倒下的地方取走她的大剑与护甲',
  'Fight beside Freyja before the charm breaks': '在魅惑解除前与弗蕾亚并肩作战',
  'Fight beside Freyja at the Shadow Keep': '在幽影城与弗蕾亚并肩作战',
  'Freyja’s greatsword and armor': '弗蕾亚的大剑与护甲',
  'Claim a Great Rune and have Enia show you the Two Fingers':
    '取得一枚大卢恩，并让恩雅为你展示双指',
  'Meet Nepheli at Roundtable Hold': '在圆桌厅堂与涅斐丽相遇',
  'Hold two Great Runes': '持有两枚大卢恩',
  'Accept Seluvis’s Potion': '接受赛尔维斯的药',
  'After Maliketh falls he leaves the Hold and waits for you at the Erdtree.':
    '玛利喀斯倒下后他会离开圆桌厅堂，在黄金树旁等你。',
  'The Roundtable’s all-knowing spymaster, who trades lore for your discoveries.':
    '圆桌厅堂无所不知的情报头子，用见闻换取你的发现。',
  'His dialogue about his adopted daughter (dialogue only, no item)':
    '他关于养女的对话（仅对话，无物品）',
  'Gideon’s dialogue about Seluvis (dialogue only, no item)':
    '基甸关于赛尔维斯的对话（仅对话，无物品）',
  'His lead on the Albinauric woman (dialogue only, no item)':
    '他关于亚人女子的线索（仅对话，无物品）',
  'Black Flame’s Protection': '黑焰的守护',
  'Lord’s Divine Fortification': '王者的神性防护',
  'Law of Causality': '因果律',
  'Hear Gideon’s welcome on your first visit to Roundtable Hold':
    '首次到访圆桌厅堂时听基甸的欢迎',
  'Talk to Gideon in his room: he asks you to seek the Great Runes':
    '在他房间与基甸交谈：他让你寻找大卢恩',
  'Ask him about the other shardbearers': '向他询问其他碎片君王',
  'Ask Gideon about Nepheli after meeting her in the Hold':
    '在圆桌厅堂与涅斐丽相遇后，向基甸询问她',
  'Claim a second Great Rune and report to Gideon':
    '取得第二枚大卢恩并向基甸复命',
  'Hand Seluvis’s potion to Gideon': '把赛尔维斯的药交给基甸',
  'After Ensha ambushes you, ask Gideon about him':
    '恩夏伏击你之后，向基甸询问他',
  'Use the reunited medallion at the Grand Lift of Rold, then tell Gideon':
    '在罗德尔大升降机使用复合勋章，然后告知基甸',
  'Defeat Malenia, then ask Gideon about the Haligtree roots':
    '击败玛莲妮亚后，向基甸询问圣树根部',
  'Defeat Mohg, then ask Gideon about the cocoon':
    '击败蒙格后，向基甸询问那个茧',
  'Reach the Mohgwyn Dynasty Mausoleum, then tell Gideon':
    '抵达蒙格温王朝陵寝后，告知基甸',
  'Talk to Gideon once the Erdtree has burned': '黄金树烧毁后与基甸交谈',
  'Gideon on Nepheli': '基甸谈涅斐丽',
  'Seluvis’s potion': '赛尔维斯的药',
  'Gideon on Ensha and the secret medallion': '基甸谈恩夏与秘密徽章',
  'The Haligtree Secret Medallion': '圣树秘密徽章',
  'The Haligtree’s roots': '圣树的根部',
  'The Lord of Blood’s cocoon': '鲜血君王的茧',
  'The Mohgwyn Dynasty Mausoleum': '蒙格温王朝陵寝',
  'Nepheli takes Stormveil’s throne': '涅斐丽登上史东薇尔的王座',
  'Either way leads on; the main gate means a fight in the courtyard.':
    '两条路都能继续；走正门意味着在庭院里打一场。',
  'Catching him on the cliff also earns the Grace Mimic.':
    '在悬崖边抓住他也能获得「恩宠拟态」。',
  'Stormveil’s shifty gatekeeper, who opens the castle, robs the dead and serves whoever sits the throne.':
    '史东薇尔城那位滑头的守门人，开城门、劫掠死者，谁坐上王座就伺候谁。',
  'His shop before Godrick': '他在葛瑞克之前的商店',
  'Gostoc’s shop': '戈斯托克的商店',
  'Gostoc’s shop, if it wasn’t open already': '戈斯托克的商店，若它尚未开张',
  'Ancient Dragon Smithing Stone in Gostoc’s shop': '戈斯托克店里的古龙锻造石',
  'Meet Gostoc beside the entrance to Stormveil Castle':
    '在史东薇尔城入口旁与戈斯托克会面',
  'Enter the castle: have him open the main gate, or take his side path':
    '进入城堡：让他打开正门，或走他的侧路',
  'Catch him following you on the cliff past Stormveil Cliffside, or bring him the Rusty Key by the main gate: he starts selling':
    '在风暴薇尔崖道之后的悬崖上抓住跟踪你的他，或把正门旁的锈钥匙带给他：他便开始卖货',
  'After Godrick falls, talk to Gostoc by his grace':
    '葛瑞克倒下后，在他的赐福旁与戈斯托克交谈',
  'Once Nepheli rules Stormveil, talk to Gostoc in the throne room':
    '涅斐丽统治史东薇尔后，在王座厅与戈斯托克交谈',
  'Open Gostoc’s shop before Godrick falls': '在葛瑞克倒下前打开戈斯托克的商店',
  'Talk to Millicent at Gowry’s Shack (he leaves while she is there)':
    '在格威的小屋与米莉森交谈（她在时他会离开）',
  'Give Millicent the Valkyrie’s Prosthesis': '把女武神的义手交给米莉森',
  'Millicent has left for the Haligtree': '米莉森已前往圣树',
  'Gowry’s Shack': '格威的小屋',
  'Loot his body.': '拾取他的尸体。',
  'A gentle old sage in a Caelid shack who asks you to look after Millicent, for reasons of his own.':
    '盖利德小屋中一位温和的老贤者，出于自己的理由请你照顾米莉森。',
  'Desperate Prayer': '绝望的祈祷',
  'Gowry’s plea to side with Millicent’s sisters':
    '格威劝你站在米莉森的姐妹一边',
  'Gowry’s shop: Glintstone Stars, Night Shard and Night Maiden’s Mist':
    '格威的商店：辉石星辰、夜之碎片与夜之女巫的雾',
  'Pest Threads in Gowry’s shop': '格威店里的虫丝',
  'Meet Gowry at his shack and hear his request':
    '在他的小屋与格威相遇，听他的请求',
  'Defeat Commander O’Neil in the Swamp of Aeonia for the broken needle':
    '在艾欧尼亚沼泽击败指挥官奥尼尔，取得折断的针',
  'Bring him the broken needle': '把折断的针带给他',
  'Rest, then collect the mended needle from him':
    '休息后，从他处取得修复好的针',
  'Ask him where Millicent is': '问他米莉森在哪里',
  'Give Millicent the needle (her questline)': '把针交给米莉森（她的任务线）',
  'Once Millicent has visited the shack, talk to him about it':
    '米莉森造访小屋后，与他谈这件事',
  'Tell him you gave Millicent the prosthesis': '告诉他你已把义手交给米莉森',
  'Buy Pest Threads from him, then ask him about Malenia':
    '从他处购买虫丝，再向他询问玛莲妮亚',
  'While Millicent waits in the Haligtree, talk to Gowry: he begs you to side with her sisters':
    '趁米莉森在圣树等待时与格威交谈：他恳求你站在她姐妹一边',
  'Return to the shack and hear him lament': '回到小屋听他哀叹',
  'Strike Gowry down at his shack and loot him': '在他的小屋击杀格威并搜刮',
  'Return to the shack: Gowry is dead': '回到小屋：格威已死',
  'Millicent’s fate at the Haligtree': '米莉森在圣树的结局',
  'You aided Millicent': '你帮助了米莉森',
  'You defeated Millicent for her sisters': '你为她的姐妹击败了米莉森',
  'Buy Pest Threads and ask about Malenia': '购买虫丝并询问玛莲妮亚',
  'Hear what Gowry really wants': '听格威真正想要什么',
  'Kill Gowry for his belongings': '为夺取遗物杀死格威',
  'Defeat the Divine Beast Dancing Lion in Belurat (it drops the Divine Beast Head)':
    '在贝鲁拉特击败神兽舞狮（它掉落神兽之头）',
  'Belurat, second-floor storeroom': '贝鲁拉特，二楼储藏室',
  'She’ll hand out another stew whenever you have none.':
    '只要你身上没有，她就会再给你一份炖菜。',
  'An old hornsent woman hiding in Belurat, who mistakes you for a kinsman once you wear the Divine Beast’s head.':
    '藏身于贝鲁拉特的角人老妇，你戴上神兽之头后，她会把你误认作族人。',
  'Her first conversation': '她的第一次对话',
  'A fresh Scorpion Stew from her whenever you have none':
    '只要你身上没有，她就会再给你一份新鲜的蝎子炖菜',
  'Find the Storeroom Key in Belurat': '在贝鲁拉特找到储藏室钥匙',
  'Unlock the second-floor storeroom and talk to the Grandam':
    '打开二楼储藏室，与大母交谈',
  'Wear the Divine Beast Head and talk to her, then rest and talk again':
    '戴上神兽之头与她交谈，休息后再谈一次',
  'After Messmer falls, wear the head again and talk to her for a Gourmet Scorpion Stew':
    '梅瑟莫倒下后，再次戴上头饰与她交谈，取得美味的蝎子炖菜',
  'Rest, return and take the last Gourmet Scorpion Stew from her body':
    '休息后返回，从她的尸体上取下最后一份美味的蝎子炖菜',
  'Meet her before the Dancing Lion': '在舞狮前与她相遇',
  'Carry a Deathroot (Beast Eye shudders when one is near)':
    '携带一根死根（附近有死根时兽之眼会颤动）',
  'He doesn’t die: wear his HP down and he stops attacking.':
    '他不会死：把他的血打空，他就会停止攻击。',
  'He howls and leaves the Sanctum for good.': '他长嚎一声，永远离开圣所。',
  'A bestial clergyman in Dragonbarrow who devours Deathroot, paying for each with a beast-sacred gift.':
    '龙墓一位兽人神职者，吞食死根，每吞一根都以兽之圣物回报。',
  'Find Gurranq in the Bestial Sanctum': '在兽之圣所找到古兰格',
  'Rest, return, and fight Gurranq until he calms down':
    '休息后返回，与古兰格交手直到他平静下来',
  'Give Gurranq the ninth and last Deathroot':
    '把第九根、也是最后一根死根交给古兰格',
  'Get a Scorpion Stew from the Hornsent Grandam in Belurat':
    '从贝鲁拉特的角人大母那里取得蝎子炖菜',
  'Hornsent has moved to Highroad Cross (reach Scadu Altus, or break Miquella’s charm)':
    '角人已迁往大道十字（抵达幽影亚坛，或破除米凯拉的魅惑）',
  'He hands over three of them.': '他会交出三个。',
  'Beating Messmer without him sends Hornsent to fight beside Leda in Enir-Ilim instead.':
    '不带他击败梅瑟莫，角人就会改在艾尼尔·伊利姆与蕾妲并肩作战。',
  'Ancient Ruins of Rauh, near the Church of the Bud':
    '劳赫古遗迹，在花蕾教堂附近',
  'A masked hornsent warrior out for revenge on Messmer and the crusade that burned his people.':
    '戴面具的角人战士，要向梅瑟莫和烧毁他族人的十字军复仇。',
  'Three Furnace Visages': '三个熔炉面',
  'Hornsent’s help against the Golden Hippopotamus': '角人对抗黄金河马的助战',
  'Meet Hornsent at Three-Path Cross and accept his Cross Map':
    '在三岔路与角人相遇，接受他的十字地图',
  'Give Hornsent a Scorpion Stew': '给角人一份蝎子炖菜',
  'After reaching Scadu Altus, talk to him at Highroad Cross for the New Cross Map':
    '抵达幽影亚坛后，在大道十字与他交谈，取得新十字地图',
  'Once Miquella’s charm breaks, talk to him at Highroad Cross, then rest':
    '米凯拉的魅惑解除后，在大道十字与他交谈，然后休息',
  'Summon Hornsent to fight the Golden Hippopotamus': '召唤角人对抗黄金河马',
  'Keep Leda from getting him: at the Storehouse elevator, help Hornsent or ignore both signs':
    '别让蕾妲得手：在保管库电梯处帮助角人，或两边都不理会',
  'Summon Hornsent from his sign outside Messmer’s chamber and defeat Messmer together':
    '从梅瑟莫房间外的标记召唤角人，与他一同击败梅瑟莫',
  'Talk to him in Messmer’s chamber after the fight':
    '战斗后在梅瑟莫的房间与他交谈',
  'Defeat him when he invades you in the Ancient Ruins of Rauh':
    '他在劳赫古遗迹入侵你时击败他',
  'Share a hornsent meal': '共享一餐角人料理',
  'Fight the Golden Hippopotamus together': '一同对抗黄金河马',
  'Irina has died (take her letter; she dies once it reaches Edgar, or once you reach Liurnia)':
    '伊蕾娜已死（拿走她的信；信送到埃德加手中或你抵达利耶尼亚后她就会死）',
  'Rest at the grace (don’t just travel there) if she isn’t standing by it.':
    '若她不在赐福旁，请在赐福处休息（不要只传送过去）。',
  'Grapes: Stormveil Castle (the room behind Godrick’s throne), under the planks at the Purified Ruins, and Edgar’s drop at Revenger’s Shack.':
    '葡萄：史东薇尔城（葛瑞克王座后的房间）、净化废墟的木板下，以及复仇者小屋埃德加的掉落。',
  'West of the Purified Ruins': '净化废墟以西',
  'Required: keep talking until she has nothing left to say, then rest.':
    '必须：一直对话到她没有新内容，然后休息。',
  'She leads you to the Three Fingers’ door.': '她带你前往三指之门。',
  'To reach the Three Fingers, remove all your armor and open the sealed door. Taking their flame overrides every other ending unless you later cure it with Miquella’s Needle.':
    '要抵达三指，必须脱掉全部护甲，打开封印之门。接受三指的癫火会覆盖其他所有结局，除非之后用米凯拉的针解除。',
  'A blind maiden in Liurnia who hungers for Shabriri Grapes and is fated to become a Finger Maiden for the Frenzied Flame.':
    '利耶尼亚一位渴望沙布利里葡萄的盲眼少女，注定成为癫火的指头女巫。',
  'The Lord of Frenzied Flame ending': '癫火之王的结局',
  'Meet Hyetta at the Lake-Facing Cliffs': '在临湖悬崖与海妲相遇',
  'Give her a Shabriri Grape': '给她一颗沙布利里葡萄',
  'Give her a second grape west of the Purified Ruins':
    '在净化废墟以西给她第二颗葡萄',
  'Give her a third grape north of the Gate Town Bridge':
    '在门镇桥以北给她第三颗葡萄',
  'Tell her what the grapes really are': '告诉她葡萄究竟是什么',
  'Talk to her again: she will become a Finger Maiden':
    '再与她交谈：她将成为指头女巫',
  'Find her at Bellum Church': '在贝卢姆教堂找到她',
  'Defeat Festering Fingerprint Vyke near the Church of Inhibition for a Fingerprint Grape':
    '在禁忌教堂附近击败溃烂指痕维克，取得指痕葡萄',
  'Give her the Fingerprint Grape': '把指痕葡萄交给她',
  'Talk to her at the Frenzied Flame Proscription': '在癫火禁地与她交谈',
  'Take the Three Fingers’ flame, then talk to her':
    '接受三指的火焰，然后与她交谈',
  'Touch her eye with the flame': '用火焰触碰她的眼睛',
  'Hear her last words, then take the Frenzied Flame Seal':
    '听完她最后的遗言，取得癫火之印',
  'Defeat Mohg, the Omen': '击败恶兆蒙格',
  'Reach the Jagged Peak': '抵达锯齿山',
  'Get Thiollier’s Concoction from Thiollier': '从蒂奥利耶处取得他的调配药',
  'Give her Thiollier’s Concoction before Bayle dies':
    '在贝勒死前把蒂奥利耶的调配药交给她',
  'Checked by owning the blessing; it may not count once it’s been used.':
    '通过拥有该祝福来判定；使用过后可能不再计数。',
  'Leaves no saved trace. Confirmed by the next steps.':
    '不留下存档痕迹。由后续步骤确认。',
  'Igon’s questline ends here.': '伊贡的任务线在此结束。',
  'A dragon-hunting knight sworn to kill Bayle, and the priestess of the Grand Altar who blesses the dragon-communing.':
    '立誓讨伐贝勒的猎龙骑士，以及为大祭坛的龙之交流赐福的女祭司。',
  'The Priestess’s other ending: Dragonbolt of Florissax and Ancient Dragon Florissax':
    '女祭司的另一结局：芙柔桑克斯的龙雷与古龙芙柔桑克斯',
  'Igon’s summon sign for Bayle the Dread': '伊贡为讨伐贝勒·德雷德的助战标记',
  'Meet Igon near the Pillar Path Waypoint': '在柱路驿站点附近与伊贡相遇',
  'Reach the Jagged Peak and meet the Priestess at the Grand Altar of Dragon Communion':
    '抵达锯齿山，在龙之交流大祭坛与女祭司会面',
  'Accept the Ancient Dragon’s Blessing from her': '接受她的古龙祝福',
  'Give her Thiollier’s Concoction at night': '夜里把蒂奥利耶的调配药交给她',
  'Defeat the Jagged Peak Drake pair; Igon calls out to you':
    '击败锯齿山的那对飞龙；伊贡会呼唤你',
  'Speak to Igon at the nearby canyon mouth: Igon’s Furled Finger':
    '在附近峡谷口与伊贡交谈：伊贡的卷指',
  'Summon Igon to help you defeat Bayle the Dread':
    '召唤伊贡协助击败贝勒·德雷德',
  'Collect Igon’s gear where he stood on the Jagged Peak':
    '在锯齿山他站立处收集伊贡的装备',
  'Return to the Grand Altar of Dragon Communion': '回到龙之交流大祭坛',
  'Collect the Priestess Heart and Flowerstone Gavel at the altar':
    '在祭坛取得女祭司之心与花石槌',
  'Speak to her: the Dragonbolt of Florissax': '与她交谈：芙柔桑克斯的龙雷',
  'Admit you put her to sleep: Ancient Dragon Florissax':
    '承认是你让她入睡：古龙芙柔桑克斯',
  'How does the Priestess end?': '女祭司的结局是什么？',
  'You left her be': '你放过了她',
  'You gave her Thiollier’s Concoction': '你已把蒂奥利耶的调配药交给她',
  'Put the Priestess to sleep': '让女祭司入睡',
  'Defeat Bayle the Dread': '击败贝勒·德雷德',
  'Defeat the Jagged Peak Drake pair': '击败锯齿山的那对飞龙',
  'Find Blaidd sealed in the Forlorn Hound Evergaol':
    '在荒废猎犬监牢找到被封印的布莱泽',
  'Defeat the maddened Blaidd': '击败发狂的布莱泽',
  'Iji dies once you rest or reload afterwards.':
    '你之后休息或重载，伊吉就会死。',
  'A giant blacksmith on the road to Caria Manor, sworn to Ranni and fond of Blaidd.':
    '通往卡利亚庄园路上的巨人铁匠，效忠菈妮，喜爱布莱泽。',
  'Iji’s account of why he sealed Blaidd (dialogue only, no item)':
    '伊吉关于为何封禁布莱泽的叙述（仅对话，无物品）',
  'Iji’s shop: Somber Smithing Stones, and weapon upgrades':
    '伊吉的商店：暗色锻造石，以及武器强化',
  'Meet Iji by the Road to the Manor': '在通往官邸的路上与伊吉相遇',
  'Talk to Iji’s spirit at Ranni’s Rise': '在菈妮魔法师塔与伊吉的亡魂交谈',
  'Back on the road, ask Iji about Nokron and Blaidd':
    '回到路上，向伊吉询问诺克隆与布莱泽',
  'Ask Iji why Blaidd is in the evergaol': '问伊吉布莱泽为何被关进监牢',
  'Tell Iji that Blaidd is gone': '告诉伊吉布莱泽已经走了',
  'Take Iji’s Bell Bearing and Mirrorhelm from his body':
    '从他的遗体上取下伊吉的铃珠与镜盔',
  'Ask Iji why Blaidd is sealed away': '问伊吉布莱泽为何被封印',
  'Collect what Iji left behind': '收集伊吉留下的东西',
  'Her fate is only set in motion once you accept. Refusing leaves her waiting.':
    '她的命运要等你接受后才开始转动。拒绝则她一直等待。',
  'Edgar stands on the castle walls': '埃德加站在城墙之上',
  'Happens on its own once you deliver the letter, light a grace in Liurnia, defeat Godrick, or Edgar dies, whichever comes first.':
    '交信、在利耶尼亚点亮赐福、击败葛瑞克，或埃德加死亡——任一条件先满足就会自行触发。',
  'Edgar mourns her here once the Leonine Misbegotten is dead (his questline).':
    '狮头混种死后，埃德加会在这里悼念她（他的任务线）。',
  'A blind girl past the Bridge of Sacrifice who asks you to carry a letter to her father at Castle Morne.':
    '献祭桥后的盲眼少女，托你把一封信送到摩恩城的父亲手中。',
  'Edgar reading his daughter’s letter': '埃德加读女儿的信',
  'Meet Irina just past the Bridge of Sacrifice': '在献祭桥后与伊蕾娜相遇',
  'Agree to carry her letter to her father': '答应把她的信送给她的父亲',
  'Hand the letter to Edgar at Castle Morne': '在摩恩城把信交给埃德加',
  'Irina is killed while you are away': '你离开期间伊蕾娜被杀',
  'Return to the Bridge of Sacrifice and find her body':
    '回到献祭桥找到她的遗体',
  'Deliver the letter': '送信',
  'Meet Iron Fist Alexander': '与铁拳亚历山大相遇',
  'Diallos moves to Jarburg (Diallos’s questline)':
    '迪亚罗斯迁往壶村（迪亚罗斯任务线）',
  'Get Alexander’s Innards (end of Alexander’s questline)':
    '取得亚历山大的内容物（亚历山大任务线终点）',
  'His story doesn’t move on until you’ve met Alexander.':
    '在你遇到亚历山大之前，他的故事不会推进。',
  'Pass time at a grace; he sleeps at night.': '在赐福处打发时间；他夜里才睡。',
  'A little living jar in Jarburg who dreams of becoming a great warrior jar like Alexander.':
    '壶村的一只小活壶，梦想成为像亚历山大那样的伟大战士壶。',
  'His talks about Alexander and the poachers': '他关于亚历山大与盗猎者的谈话',
  'Jar-Bairn’s scenes with Diallos': '壶崽与迪亚罗斯的剧情',
  'Find Jar-Bairn in Jarburg and talk to him': '在壶村找到壶崽并与他交谈',
  'Reload and talk to him again': '重载后再与他交谈',
  'Meet Alexander, then come back: Jar-Bairn is properly awake':
    '先与亚历山大相遇再回来：壶崽才真正清醒',
  'Reload and hear him talk about Alexander': '重载后听他谈亚历山大',
  'Reload again and hear about the poachers': '再次重载，听他说盗猎者',
  'Talk to him about Diallos once Diallos moves to Jarburg':
    '迪亚罗斯迁往壶村后，与他谈迪亚罗斯的事',
  'Let a day pass, then find him in the middle of town':
    '过一天后，在镇中央找到他',
  'Reload and talk to him kneeling by Diallos':
    '重载后与跪在迪亚罗斯旁的他交谈',
  'Talk to him back at his usual spot': '回到他常待的地方与他交谈',
  'Give him Alexander’s Innards': '把亚历山大的内容物交给他',
  'Pick up the Companion Jar where he sat': '在他坐过的地方拾取伙伴之壶',
  'Keep chatting with Jar-Bairn between reloads': '每次重载后都与壶崽多聊几句',
  'Jar-Bairn and Diallos': '壶崽与迪亚罗斯',
  'Take Sellen’s Primal Glintstone from her real body':
    '从瑟濂真正的身体上取走原始辉石',
  'Give Sellen her new body (Sellen’s questline)':
    '把新身体交给瑟濂（瑟濂任务线）',
  'Witchbane Ruins, Weeping Peninsula': '巫术废墟，哭嚎半岛',
  'Summon sign outside Rennala’s library': '雷娜菈图书馆外的助战标记',
  'Sellen drops her bell bearing and crown.': '瑟濂会掉落她的铃珠与头冠。',
  'The Redmane herald who calls the Radahn Festival, then turns to hunting the sorceress Sellen.':
    '召集拉塔恩祭典的红狮子传令官，之后转而追猎魔法师瑟濂。',
  'Meet Jerren at the Radahn Festival in Redmane Castle':
    '在红狮子城的拉塔恩祭典与杰廉会面',
  'Hear him out about Radahn and take the Heartening Cry':
    '听他说完拉塔恩的事，取得「鼓舞之吼」',
  'Talk to Jerren after Radahn falls': '拉塔恩陨落后与杰廉交谈',
  'Find Jerren at the Witchbane Ruins': '在巫术废墟找到杰廉',
  'Help Jerren defeat Sellen': '帮助杰廉击败瑟濂',
  'Talk to Jerren outside the library for his reward':
    '在图书馆外向杰廉领取报酬',
  'Defeat Jerren as Sellen’s summon': '作为瑟濂的召唤物击败杰廉',
  'At the Grand Library doors: whose summon sign do you take?':
    '在大图书馆门前：你接哪一方的助战标记？',
  'Join Jerren’s hunt and defeat Sellen': '加入杰廉的猎杀，击败瑟濂',
  'Defend Sellen and defeat Jerren': '保护瑟濂，击败杰廉',
  'Ring the first sacred bell for Count Ymir': '为尤弥尔伯爵敲响第一口圣钟',
  'Defeat Swordhand of Night Anna’s invasion': '击败「夜之剑手 安娜」的入侵',
  'Have an Iris of Grace (two in the Shadow Keep)':
    '持有一枚「恩宠之瞳」（幽影城有两枚）',
  'Have an Iris of Occultation (Shadow Keep, Fort of Reprimand)':
    '持有一枚「遮蔽之瞳」（幽影城、惩戒要塞）',
  'Messmer’s Dark Chamber, Shadow Keep': '梅瑟莫的暗室，幽影城',
  'Summoning her there keeps you from summoning Hornsent for the same fight.':
    '在那里召唤她就不能再召唤角人参加同一场战斗。',
  'Finger Birthing Grounds (Count Ymir’s questline)':
    '指头孕育地（尤弥尔伯爵任务线）',
  'Top of Rabbath’s Rise': '拉巴斯魔法师塔顶',
  'Ymir’s silent swordhand, who fights at your side until she has to fight against you.':
    '尤弥尔沉默的剑手，与你并肩作战，直到不得不与你为敌。',
  'Jolán’s help against the Ghostflame Dragon': '乔兰对抗幽焰龙的助战',
  'Jolán’s help against Messmer': '乔兰对抗梅瑟莫的助战',
  'Jolán’s help against the Tree Sentinels': '乔兰对抗树守卫的助战',
  'Jolán’s dialogue about her sister': '乔兰关于她妹妹的对话',
  'Find Jolán leaning on a pillar in the Cathedral of Manus Metyr':
    '在玛努斯·瑟利斯大教堂找到倚着石柱的乔兰',
  'Summon Jolán for the Ghostflame Dragon on the Cerulean Coast':
    '在蔚蓝海岸召唤乔兰对抗幽焰龙',
  'Summon Jolán for Messmer the Impaler': '召唤乔兰对抗「穿刺者」梅瑟莫',
  'Summon Jolán for the two Tree Sentinels in the Hinterland':
    '在腹地召唤乔兰对抗两个树守卫',
  'After beating Anna’s invasion, speak to Jolán in the cathedral':
    '击败安娜的入侵后，在大教堂与乔兰交谈',
  'Defeat Metyr, Mother of Fingers for Ymir: Jolán turns on you':
    '为尤弥尔击败「指头之母」米特尔：乔兰会与你为敌',
  'Defeat Jolán’s invasion at Ymir’s throne, then Count Ymir himself':
    '在尤弥尔王座击败乔兰的入侵，再击败尤弥尔伯爵本人',
  'Rest, then speak to Jolán slumped against her pillar':
    '休息后，与倚在石柱上的乔兰交谈',
  'Give Jolán the Iris of Grace: her spirit ash':
    '把恩宠之瞳交给乔兰：她的骨灰',
  'Bring her ash to Anna’s puppet atop Rabbath’s Rise: Jolán and Anna':
    '把她的骨灰送到拉巴斯魔法师塔顶安娜的人偶处：乔兰与安娜',
  'Give Jolán the Iris of Occultation and take the Sword of Night':
    '把遮蔽之瞳交给乔兰，取得夜之剑',
  'Which iris do you give Jolán?': '你给乔兰哪一枚瞳？',
  'Give her the Iris of Grace': '把恩宠之瞳交给她',
  'Give her the Iris of Occultation': '把遮蔽之瞳交给她',
  'Jolán against the Cerulean Coast’s Ghostflame Dragon':
    '乔兰对抗蔚蓝海岸的幽焰龙',
  'Jolán against Messmer': '乔兰对抗梅瑟莫',
  'Jolán against the Hinterland’s Tree Sentinels': '乔兰对抗腹地的树守卫',
  'Tell Jolán about Anna': '告诉乔兰安娜的事',
  'Defeat the Ghostflame Dragon on the Cerulean Coast': '在蔚蓝海岸击败幽焰龙',
  'Defeat the Tree Sentinels in the Hinterland': '在腹地击败树守卫',
  'A Limgrave noble looking for a worthy lord for Stormveil Castle, and a vassal to serve him.':
    '宁姆格福的一位贵族，为史东薇尔城寻找配得上它的领主，也寻找能效忠的封臣。',
  'Meet Kenneth Haight in the Mistwood': '在雾林与肯尼斯·海特相遇',
  'Clear Fort Haight of Godrick’s soldiers': '清剿海特要塞中葛瑞克的士兵',
  'Return to Kenneth: Erdsteel Dagger': '回到肯尼斯处：地钢匕首',
  'Agree to enter his service': '答应为他效力',
  'Talk to Kenneth atop Fort Haight': '在海特要塞顶与肯尼斯交谈',
  'Once Nepheli rules Stormveil, talk to Kenneth in the throne room':
    '涅斐丽统治史东薇尔后，在王座厅与肯尼斯交谈',
  'Unmask Albus in the Village of the Albinaurics and take the right medallion half':
    '在亚人村揭开阿尔巴斯的伪装，取走右侧的徽章半片',
  'Gideon can tell you where she is once Ensha’s ambush is behind you.':
    '等恩夏的伏击过后，基甸才能告诉你她在哪里。',
  'Consecrated Snowfield, after the hidden lift': '奉献雪原，隐藏升降机之后',
  'Summon her nearby first.': '先在附近召唤她。',
  'An Albinauric archer guarding her dead wolf in Liurnia, who asks to be taken to Miquella’s Haligtree.':
    '利耶尼亚一位守护死去狼群的白色亚人弓箭手，请求你带她去米凯拉的圣树。',
  'Her line guiding you to Castle Sol': '她指引你前往索尔城的那句话',
  'Her line on arriving in the Consecrated Snowfield':
    '她抵达奉献雪原时的那句话',
  'Meet Latenna at the Slumbering Wolf’s Shack': '在沉睡之狼小屋与拉坦娜相遇',
  'Show her the right half of the Haligtree Secret Medallion':
    '给她看圣树秘密徽章的右半',
  'Agree to take her to the Haligtree: she becomes a spirit ash':
    '答应带她去圣树：她会化作骨灰',
  'Hear Latenna speak northeast of the Ancient Snow Valley Ruins':
    '在古雪谷遗迹东北听取拉坦娜的话',
  'Hear Latenna speak as you reach the Consecrated Snowfield':
    '抵达奉献雪原时听取拉坦娜的话',
  'Talk to the giant Albinauric at the Apostate Derelict':
    '在叛教者遗迹与巨大的白色亚人交谈',
  'Latenna speaks up near Castle Sol': '拉坦娜在索尔城附近开口',
  'Latenna speaks up in the Consecrated Snowfield': '拉坦娜在奉献雪原开口说话',
  'Pick up the left half of the Haligtree Secret Medallion at Castle Sol':
    '在索尔城取得圣树秘密徽章的左半',
  'Leda has moved to Highroad Cross (reach the Highroad Cross area)':
    '蕾妲已迁往大道十字（抵达大道十字区域）',
  'Castle Ensis, before Rellana’s fog gate': '恩西斯城，蕾拉娜雾门前',
  'Either answer ends the same way: she decides Hornsent is the threat.':
    '无论怎么回答，结果都一样：她认定角人是威胁。',
  'Hornsent dies for good.': '角人会彻底死去。',
  'Leda won’t ask for help against Ansbach afterwards.':
    '之后蕾妲不会再请你帮忙对抗安帕赫。',
  'Ansbach dies for good.': '安帕赫会彻底死去。',
  'Entering Enir-Ilim without taking any side fails Leda’s questline.':
    '不选任何一方就进入艾尼尔·伊利姆，会让蕾妲的任务线失败。',
  'At Highroad Cross (another copy lies at the Moorth Ruins)':
    '在大道十字（另一份在穆斯遗迹）',
  'Enir-Ilim, on the climb to the Divine Gate': '艾尼尔·伊利姆，攀登神门途中',
  'Whoever you didn’t side with (Dane, Freyja, Hornsent, Moore…) fights beside her.':
    '你没有选择的那一方（丹恩、弗蕾亚、角人、摩尔……）会与她并肩作战。',
  'Miquella’s knight, who leads his followers through the Land of Shadow and hunts the ones she calls traitors.':
    '米凯拉的骑士，率领追随者穿越幽影地，并追猎她口中的叛徒。',
  'Leda’s help against Rellana': '蕾妲对抗蕾拉娜的助战',
  'Leda’s lead on Dryleaf Dane': '蕾妲关于枯叶丹恩的线索',
  'Hornsent’s Falx and set (plus the Lacerating Crossed-Tree), or Ash of War: Swift Slash and Leda’s Rune':
    '角人的弯刀与套装（外加「撕裂交错树」），或战灰：迅斩与蕾妲的卢恩',
  'Lacerating Crossed-Tree': '撕裂交错树',
  'Ansbach’s set and Longbow (plus the Retaliatory Crossed-Tree), or Ansbach’s Longbow and Leda’s Rune':
    '安帕赫的套装与长弓（外加「报复交错树」），或安帕赫的长弓与蕾妲的卢恩',
  'Retaliatory Crossed-Tree': '报复交错树',
  'Message from Leda': '蕾妲的来信',
  'Leda’s Armor': '蕾妲的护甲',
  'The Land of Shadow (Shadow of the Erdtree)': '幽影地（黄金树幽影）',
  'Talk to Leda by the giant cocoon in Mohg’s palace, then touch the cocoon':
    '在蒙格宫殿的巨大茧旁与蕾妲交谈，然后触碰茧',
  'Read the message Leda left atop Belurat': '读蕾妲留在贝鲁拉特顶端的留言',
  'Read her next message by Miquella’s Cross in Castle Ensis':
    '在恩西斯城米凯拉十字架旁读她的下一条留言',
  'Summon Leda to fight Rellana': '召唤蕾妲对抗蕾拉娜',
  'Talk to Leda at Highroad Cross': '在大道十字与蕾妲交谈',
  'Talk to Leda again to hear about Dryleaf Dane':
    '再与蕾妲交谈，听她讲枯叶丹恩',
  'Once the charm breaks, talk to Leda again and name a suspect (Thiollier or Hornsent)':
    '魅惑解除后，再与蕾妲交谈并指认一名嫌疑人（蒂奥利耶或角人）',
  'Use Leda’s sign and defeat Hornsent with her':
    '使用蕾妲的标记，与她一同击败角人',
  'Talk to Leda at Highroad Cross for the Lacerating Crossed-Tree':
    '在大道十字与蕾妲交谈，取得撕裂交错树',
  'Use Hornsent’s sign and drive Leda off': '使用角人的标记，把蕾妲击退',
  'After Messmer falls, talk to Leda at Highroad Cross, rest, and talk again':
    '梅瑟莫倒下后，在大道十字与蕾妲交谈，休息后再谈一次',
  'Use Leda’s sign and defeat Ansbach with her':
    '使用蕾妲的标记，与她一同击败安帕赫',
  'Talk to Leda at Highroad Cross for the Retaliatory Crossed-Tree':
    '在大道十字与蕾妲交谈，取得报复交错树',
  'Use Ansbach’s sign and drive Leda off': '使用安帕赫的标记，把蕾妲击退',
  'Have answered at least one of those summon signs (for Leda, Hornsent or Ansbach)':
    '至少回应过其中一处助战标记（蕾妲、角人或安帕赫）',
  'Once Messmer is dead and Leda has moved on, pick up her message':
    '梅瑟莫已死、蕾妲离开后，拾取她的留言',
  'Defeat Leda and her allies, Miquella’s Faithful, in Enir-Ilim':
    '在艾尼尔·伊利姆击败蕾妲与她的盟友——米凯拉的信徒',
  'Take Leda’s armor from where she fell': '在她倒下处取走蕾妲的护甲',
  'Two summon signs before the Storehouse elevator: whose side do you take?':
    '保管库电梯前有两处助战标记：你选哪一边？',
  'Two summon signs near Ansbach in the Storehouse: whose side do you take?':
    '保管库内安帕赫附近有两处助战标记：你选哪一边？',
  'Help Leda hunt Hornsent': '帮助蕾妲猎杀角人',
  'Help Hornsent fend off Leda': '帮助角人击退蕾妲',
  'Help Leda hunt Ansbach': '帮助蕾妲猎杀安帕赫',
  'Help Ansbach fend off Leda': '帮助安帕赫击退蕾妲',
  'Fight Rellana alongside Leda': '与蕾妲一同对抗蕾拉娜',
  'Ask Leda about Dryleaf Dane': '向蕾妲询问枯叶丹恩',
  'Leda and Hornsent at the Storehouse elevator': '保管库电梯处的蕾妲与角人',
  'Leda’s thanks for Hornsent': '蕾妲对角人的谢意',
  'Leda and Ansbach in the Specimen Storehouse': '物种保管库里的蕾妲与安帕赫',
  'Leda’s thanks for Ansbach': '蕾妲对安帕赫的谢意',
  'The note Leda leaves behind': '蕾妲留下的字条',
  'Leda’s armor': '蕾妲的护甲',
  'She appears after resting at one of a few Limgrave graces.':
    '在宁姆格福的几处赐福之一休息后她会出现。',
  'She offers once you rest at a grace past Limgrave or after meeting Margit.':
    '你在宁姆格福之外的赐福休息，或与玛尔基特相遇后，她才会提出。',
  'Beneath the Subterranean Shunning-Grounds': '地底避人坑道之下',
  'A maiden who offers to be your guide, gives you Torrent and leads you to the Forge of the Giants to burn the Erdtree.':
    '主动提出为你引路的少女，赠你托雷特，并带你前往巨人火焰大锅烧毁黄金树。',
  'Melina’s grace conversations and the Outer Order gesture':
    '梅琳娜在赐福处的对话，以及「外在律法」手势',
  'Melina’s help against Morgott (no item)':
    '梅琳娜对抗玛尔基特的助战（无物品）',
  'Melina’s last conversations before the Forge (dialogue only, no item)':
    '梅琳娜在火焰大锅前的最后对话（仅对话，无物品）',
  'Torrent, your spectral steed': '灵马托雷特',
  'The burnt Erdtree, and the road to Crumbling Farum Azula':
    '烧毁的黄金树，以及通往崩毁的亚兹拉法姆的道路',
  'Accept Melina’s offer at a grace and receive Torrent':
    '在赐福处接受梅琳娜的提议，取得托雷特',
  'Let Melina take you to Roundtable Hold': '让梅琳娜带你去圆桌厅堂',
  'Hear her at the Third Church of Marika': '在玛莉卡第三教堂听她说话',
  'Hear her at the Grand Lift of Dectus': '在迪克达斯大升降机听她说话',
  'Hear her at the Outer Wall Battleground': '在外墙战场听她说话',
  'Hear her at the Minor Erdtree Church: the Outer Order gesture':
    '在次级黄金树教堂听她说话：外在律法手势',
  'Hear her warning about the Frenzied Flame at the Cathedral of the Forsaken':
    '在弃置者大教堂听她关于癫火的警告',
  'Talk to Melina at the East Capital Rampart': '在王城东城墙与梅琳娜交谈',
  'Summon Melina with her sign outside Morgott’s arena':
    '在玛尔基特场地外用她的标记召唤梅琳娜',
  'Try to pass the thorns at the Erdtree; Melina hands you the Rold Medallion':
    '试着穿过黄金树的荆棘；梅琳娜交给你罗德尔勋章',
  'Ask Enia at Roundtable Hold about the Medallion': '在圆桌厅堂向恩雅询问徽章',
  'Hear her at the Church of Repose': '在安息教堂听她说话',
  'Hear her at the First Church of Marika': '在玛莉卡第一教堂听她说话',
  'Rest at the Forge of the Giants and tell Melina you are ready':
    '在巨人火焰大锅休息，告诉梅琳娜你准备好了',
  'Inherit the Frenzied Flame; Melina says goodbye and leaves you':
    '继承癫火；梅琳娜道别后离你而去',
  'Burn the Erdtree yourself at the Forge of the Giants':
    '在巨人火焰大锅亲手烧毁黄金树',
  'What burns the Erdtree': '什么能烧毁黄金树',
  'Let Melina become the kindling': '让梅琳娜成为火种',
  'Take the Flame of Frenzy instead': '改取癫火',
  'Talk to Melina at graces across the Lands Between':
    '在交界地各处的赐福与梅琳娜交谈',
  'Fight Morgott with Melina': '与梅琳娜一同对抗玛尔基特',
  'Talk to Melina in the Mountaintops of the Giants': '在巨人山顶与梅琳娜交谈',
  'Get the mended needle from Gowry': '从格威处取得修复好的针',
  'Keep talking to her after she recovers to receive her gift.':
    '她恢复后继续和她对话，才能收到她的礼物。',
  'Ruin-Strewn Precipice': '遗迹遍布的断崖',
  'The Shaded Castle, Altus Plateau': '暗影城塞，亚坛高原',
  'Dominula, Windmill Village': '多弥努拉，风车村',
  'Capital Outskirts': '都城郊外',
  'Forbidden Lands, before the Grand Lift of Rold': '禁域，罗德尔大升降机之前',
  'The Haligtree is reached with both halves of the Haligtree Secret Medallion.':
    '需要圣树秘密徽章的两半才能抵达圣树。',
  'Malenia’s arena, Haligtree Roots': '玛莲妮亚的场地，圣树根部',
  'Miquella’s Needle can undo the Frenzied Flame at Dragonlord Placidusax’s arena.':
    '米凯拉的针可在龙王普拉顿桑克斯的场地解除癫火。',
  'A girl rotting from scarlet rot in a Caelid church who, once healed, follows Malenia’s footsteps to the Haligtree.':
    '盖利德教堂里一名染上猩红腐败的少女，痊愈后追随玛莲妮亚的足迹前往圣树。',
  'Millicent as a summon against Magma Wyrm Makar':
    '米莉森作为助战对抗熔岩土龙玛卡尔',
  'Millicent as a summon against the Godskin Apostle':
    '米莉森作为助战对抗神皮使徒',
  'Millicent as a summon against the Draconic Tree Sentinel':
    '米莉森作为助战对抗龙树守卫',
  'Millicent as a summon against the Black Blade Kindred':
    '米莉森作为助战对抗黑刀眷属',
  'Miquella’s Needle and a Somber Ancient Dragon Smithing Stone':
    '米凯拉的针与一块暗色古龙锻造石',
  'Find Millicent at the Church of the Plague': '在瘟疫教堂找到米莉森',
  'Give her the mended Unalloyed Gold Needle': '把修复好的无垢金针交给她',
  'Rest, then find her at Gowry’s Shack': '休息后，在格威的小屋找到她',
  'Summon her at Magma Wyrm Makar': '在熔岩土龙玛卡尔处召唤她',
  'Talk to her at Erdtree-Gazing Hill': '在望树山丘与她交谈',
  'Find the Valkyrie’s Prosthesis in the Shaded Castle':
    '在暗影城塞找到女武神的义手',
  'Give her the Valkyrie’s Prosthesis': '把女武神的义手交给她',
  'Summon her against the Godskin Apostle': '召唤她对抗神皮使徒',
  'After the Godskin Apostle falls, talk to her at Windmill Heights':
    '神皮使徒倒下后，在风车高地与她交谈',
  'Summon her against the Draconic Tree Sentinel': '召唤她对抗龙树守卫',
  'Summon her against the Black Blade Kindred': '召唤她对抗黑刀眷属',
  'Talk to her at the Ancient Snow Valley Ruins': '在古雪谷遗迹与她交谈',
  'Talk to her by the Prayer Room in Elphael': '在艾尔法艾尔的祈祷室旁与她交谈',
  'Clear the way to the Drainage Channel: her two summon signs appear':
    '打通前往排水道的路：她的两处助战标记会出现',
  'Use her gold sign and beat her sisters with her':
    '使用她的金色标记，与她一同击败她的姐妹',
  'Talk to her until she says goodbye, then rest':
    '与她交谈直到她道别，然后休息',
  'Take the Unalloyed Gold Needle from her body': '从她的遗体上取下无垢金针',
  'After Malenia falls, offer the needle at the scarlet flower in her arena':
    '玛莲妮亚倒下后，在她场地的猩红花朵上献上针',
  'Invade her world and defeat her': '入侵她的世界并击败她',
  'Aid Millicent, or answer her sisters’ call':
    '帮助米莉森，或回应她姐妹的召唤',
  'Aid her against her sisters': '帮助她对抗她的姐妹',
  'Use her red sign and defeat her': '使用她的红色标记并击败她',
  'Fight Magma Wyrm Makar with her': '与她一起对抗熔岩土龙玛卡尔',
  'Fight the Godskin Apostle with her': '与她一起对抗神皮使徒',
  'Fight the Draconic Tree Sentinel with her': '与她一起对抗龙树守卫',
  'Fight the Black Blade Kindred with her': '与她一起对抗黑刀眷属',
  'Return the needle to Malenia’s flower': '把针交还给玛莲妮亚的花',
  'Defeat the Godskin Apostle at Windmill Village': '在风车村击败神皮使徒',
  'Defeat the Draconic Tree Sentinel in the Capital Outskirts':
    '在都城郊外击败龙树守卫',
  'Defeat the Black Blade Kindred in the Forbidden Lands': '在禁域击败黑刀眷属',
  'Slay the Ulcerated Tree Spirit near the Drainage Channel':
    '在排水道附近击杀溃烂树灵',
  'Meet Thiollier at the Pillar Path Cross': '在柱路十字与蒂奥利耶相遇',
  'Across Gravesite Plain, the Cerulean Coast and Scadu Altus':
    '横跨墓地平原、蔚蓝海岸与幽影亚坛',
  'Don’t kill them: one death earns a warning, a second brings Moore’s invasion. The one by the Church of the Crusade needs warming first.':
    '不要杀它们：死一只会被警告，死第二只摩尔就会入侵。十字军教堂旁的那只需要先让它暖和起来。',
  'Answering “I don’t know” leaves the question open for later.':
    '回答「我不知道」会让这个问题留到之后。',
  'Outside the Church of the Crusade, Scadu Altus': '十字军教堂外，幽影亚坛',
  'The gentle armored merchant at the Main Gate Cross who looks after the Forager Brood.':
    '正门十字路那位温和的披甲商人，照料着觅食的兽群。',
  'Black Syrup (Thiollier turns it into his Concoction)':
    '黑色糖浆（蒂奥利耶会把它做成调配药）',
  'Forager Brood Cookbooks [1]–[6]': '觅食兽群食谱[1]–[6]',
  'Forager Brood Cookbook [7]': '觅食兽群食谱[7]',
  'Moore’s shop': '摩尔的商店',
  'Meet Moore at the Main Gate Cross': '在正门十字与摩尔相遇',
  'After meeting Thiollier, talk to Moore: the Black Syrup':
    '与蒂奥利耶相遇后，与摩尔交谈：黑色糖浆',
  'Find all six Forager Broodlings around the Land of Shadow and take their cookbooks':
    '在幽影地各处找到六只觅食幼兽并取得它们的食谱',
  'Help the Broodling by the Church of the Crusade, then talk to Moore: Forager Brood Cookbook [7]':
    '帮助十字军教堂旁的幼兽，再与摩尔交谈：觅食兽群食谱[7]',
  'Once Miquella’s charm is broken, talk to Moore and hear his question':
    '米凯拉的魅惑解除后，与摩尔交谈，听他的问题',
  'Tell Moore to put it behind him': '让摩尔放下此事',
  'Face Moore among Miquella’s Faithful in Enir-Ilim':
    '在艾尼尔·伊利姆直面米凯拉信徒中的摩尔',
  'Take Moore’s Bell Bearing and Verdigris gear from his body in Enir-Ilim':
    '在艾尼尔·伊利姆从摩尔的尸体上取下铃珠与铜绿装备',
  'Tell Moore to remain sad forever': '让摩尔永远悲伤下去',
  'Take Moore’s Bell Bearing and Verdigris gear from his body outside the Church of the Crusade':
    '从十字军教堂外他的尸体上取下摩尔的铃珠与铜绿装备',
  'How do you answer Moore?': '你如何回答摩尔？',
  'Put it behind you': '放下此事',
  'Remain sad forever': '永远悲伤下去',
  'The Black Syrup for Thiollier': '给蒂奥利耶的黑色糖浆',
  'The Forager Brood': '觅食兽群',
  'Moore’s own cookbook': '摩尔自己的食谱',
  'Ask Gideon about Nepheli': '向基甸询问涅斐丽',
  'Get Seluvis’s Potion (Seluvis’s questline)':
    '取得赛尔维斯的药（赛尔维斯任务线）',
  'Stormveil Castle, before Godrick': '史东薇尔城，葛瑞克之前',
  'Gideon’s warrior foster-daughter, who can become the rightful lord of Stormveil Castle.':
    '基甸的养女战士，可以成为史东薇尔城正当的领主。',
  'Her help against Godrick': '她对抗葛瑞克的助战',
  'Her help against the Omenkiller': '她对抗恶兆杀手的助战',
  'Her help against Godfrey in the Ashen Capital':
    '她在灰烬王城对抗葛孚雷的助战',
  'Nepheli as a summon against Godrick': '涅斐丽作为助战对抗葛瑞克',
  'Nepheli as a summon against the Omenkiller': '涅斐丽作为助战对抗恶兆杀手',
  'Nepheli as lord of Stormveil Castle': '涅斐丽成为史东薇尔城的领主',
  'Nepheli as a summon against Godfrey': '涅斐丽作为助战对抗葛孚雷',
  'Nepheli Loux Puppet among Seluvis’s puppets':
    '赛尔维斯人偶中的「涅斐丽·露」人偶',
  'Meet Nepheli inside Stormveil Castle': '在史东薇尔城内与涅斐丽相遇',
  'Summon her sign outside Godrick’s arena': '在葛瑞克场地外使用她的标记召唤',
  'Talk to Nepheli at Roundtable Hold: Arsenal Charm':
    '在圆桌厅堂与涅斐丽交谈：军械护符',
  'Keep talking until she sets out after her foster father’s errand':
    '一直对话，直到她为养父的差事启程',
  'Talk to her at the Village of the Albinaurics': '在亚人村与她交谈',
  'Summon her sign at the village': '在村庄使用她的标记召唤',
  'Defeat the Omenkiller': '击败恶兆杀手',
  'Find her at the foot of the Roundtable stairs': '在圆桌厅堂阶梯下找到她',
  'Tell her what you heard from Gideon': '把从基甸处听来的话告诉她',
  'Reach the Chapel of Anticipation through the Four Belfries, beat the Grafted Scion and take the Stormhawk King ash':
    '经四钟楼前往预兆教堂，击败接肢贵种后取得风鹰王的骨灰',
  'Give Nepheli the Stormhawk King': '把风鹰王交给涅斐丽',
  'After Morgott falls, rest a few times and find her on Stormveil’s throne':
    '玛尔基特倒下后，休息几次，在史东薇尔的王座上找到她',
  'Talk to her again: Ancient Dragon Smithing Stone': '再与她交谈：古龙锻造石',
  'Summon her sign before Godfrey, First Elden Lord':
    '在葛孚雷场地前用她的标记召唤',
  'Give Nepheli Seluvis’s potion': '把赛尔维斯的药给涅斐丽',
  'What to give Nepheli': '给涅斐丽什么',
  'Give her the Stormhawk King': '把风鹰王交给她',
  'Give her Seluvis’s potion': '把赛尔维斯的药交给她',
  'Fight Godrick alongside Nepheli': '与涅斐丽并肩对抗葛瑞克',
  'Fight the Omenkiller alongside Nepheli': '与涅斐丽并肩对抗恶兆杀手',
  'Fight Godfrey alongside Nepheli': '与涅斐丽并肩对抗葛孚雷',
  'Defeat the Omenkiller at the Village of the Albinaurics':
    '在亚人村击败恶兆杀手',
  'Killing him here ends his questline.': '在这里杀死他会终结他的任务线。',
  'Talk to him again: he dozes off and leaves after you rest. The castanets are for Tanith.':
    '再和他对话一次：他会打瞌睡，你休息后他便离开。响板是给塔妮丝的。',
  'A treacherous merchant who keeps turning up, always with a trap and an apology.':
    '一个反复出现的奸诈商人，总带着陷阱和一句道歉。',
  'Calm Down! gesture': '「冷静！」手势',
  'His Scenic Isle shop and Mt. Gelmir scenes':
    '他在景胜岛商店与盖尔米尔山的剧情',
  'Bull-Goat set and Magma Whip Candlestick': '公牛套装与熔岩烛台鞭',
  'Patches’ shop': '帕奇斯的商店',
  'Patches’ shop, for good': '帕奇斯的商店，永久关闭',
  'Beat Patches in Murkwater Cave until he begs, and spare him':
    '在暗水洞把帕奇斯打到求饶，然后饶他一命',
  'Open the chest he points you to, then talk to him':
    '打开他指给你的宝箱，然后与他交谈',
  'Find Patches by the Scenic Isle': '在景胜岛找到帕奇斯',
  'Once on the Altus Plateau, ask him the way to the Erdtree':
    '抵达亚坛高原后，向他问去黄金树的路',
  'Follow the glowing stones up Mt. Gelmir and talk to him':
    '沿着发光石登上盖尔米尔山，与他交谈',
  'Reach the last stone: he kicks you off the cliff':
    '走到最后一块石头处：他会把你踢下悬崖',
  'Go back and confront him': '回去与他对质',
  'Find Patches in the Volcano Manor': '在火山官邸找到帕奇斯',
  'After your first contract, get the Letter to Patches from him':
    '完成第一次契约后，从他处取得给帕奇斯的信',
  'Invade and kill Great Horned Tragoth': '入侵并杀死大角特拉戈斯',
  'Tell Patches the job is done': '告诉帕奇斯事情办完了',
  'Rest, then ask him for your reward': '休息后，向他领取报酬',
  'Talk to Patches after Rykard falls': '拉卡德倒下后与帕奇斯交谈',
  'Find him at the Shaded Castle and take the Dancer’s Castanets':
    '在暗影城塞找到他，取得舞娘的响板',
  'Fight him again in Murkwater Cave and accept his surrender':
    '在暗水洞再战他，接受他的投降',
  'Rest, then talk to him by the campfire': '休息后，在营火旁与他交谈',
  'Fall for his chest trap': '中了他的宝箱陷阱',
  'Meet him again in Liurnia and on Mt. Gelmir':
    '在利耶尼亚与盖尔米尔山再次与他相遇',
  'Patches’ contract: Great Horned Tragoth': '帕奇斯的契约：大角特拉戈斯',
  'Defeat Elemer of the Briar in the Shaded Castle':
    '在暗影城塞击败荆棘的埃莱梅尔',
  'Have the Prayer Room Key': '持有祈祷室钥匙',
  'He can invade at the Church of the Crusade first instead; either win counts.':
    '他也可以先在十字军教堂入侵你；任一次取胜都算。',
  'Church of the Crusade, Scadu Altus': '十字军教堂，幽影亚坛',
  'A Fire Knight of the Crusade who invades you twice before you find what is left of him.':
    '十字军的火焰骑士，会在你找到他的残骸前两次入侵你。',
  'Defeat Queelign’s invasion in Belurat, Tower Settlement: Crusade Insignia':
    '在贝鲁拉特塔楼聚落击败奎利恩的入侵：十字军徽章',
  'Defeat his invasion at the Church of the Crusade: Prayer Room Key and Flame Skewer':
    '在十字军教堂击败他的入侵：祈祷室钥匙与火焰串刺',
  'Unlock the Prayer Room in the Shadow Keep’s Church District and speak to his body':
    '打开幽影城教堂区的祈祷室，与他的身体交谈',
  'Give Queelign the Iris of Grace: his spirit ash':
    '把恩宠之瞳交给奎利恩：他的骨灰',
  'Give Queelign the Iris of Occultation': '把遮蔽之瞳交给奎利恩',
  'Pick up Queelign’s Greatsword beside him': '在他身旁拾取奎利恩的大剑',
  'Which iris do you give Queelign?': '你给奎利恩哪一枚瞳？',
  'Give him the Iris of Grace': '把恩宠之瞳交给他',
  'Give him the Iris of Occultation': '把遮蔽之瞳交给他',
  'Get Torrent from Melina': '从梅琳娜处取得托雷特',
  'She is away while the Radahn Festival is on, and returns once Radahn falls.':
    '拉塔恩祭典期间她不在，拉塔恩陨落后才会回来。',
  'Turning her down first is fine. Talk to Rogier and come back to accept.':
    '先拒绝她没关系。与罗杰尔交谈后再回来接受。',
  'Blaidd’s spirit only counts if you joined while Radahn still lived.':
    '只有在拉塔恩仍活着时加入，布莱泽的助战才会计数。',
  'Seluvis dies once she has the blade, and Rogier falls into his last sleep.':
    '她拿到弑神之刃后赛尔维斯就会死，罗杰尔也会陷入最后的沉睡。',
  'The chest at the top of Renna’s Rise holds the Snow Witch set.':
    '蕾娜魔法师塔顶的宝箱里是雪之魔女套装。',
  'Ainsel River Main, past the Nokstella Waterfall Basin':
    '安瑟尔河主流，经过诺克隆斯泰拉瀑布水盆',
  'A Carian witch who cast off her flesh and plots against the Greater Will, enlisting you to recover a god-slaying blade and her Dark Moon Ring.':
    '一位舍弃肉身的卡利亚魔女，图谋对抗无上意志，委托你取回弑神之刃与她的暗月戒指。',
  'Spirit Calling Bell and Lone Wolf Ashes from Renna (the Twin Maiden Husks sell both later)':
    '蕾娜给的召魂铃与孤狼骨灰（之后双指老妪会出售这两样）',
  'Ranni’s doll conversations in Nokstella (dialogue only, no item)':
    '菈妮人偶在诺克隆斯泰拉的对话（仅对话，无物品）',
  'Dark Moon Greatsword': '暗月大剑',
  'The Age of the Stars ending, and Ranni’s plans for it':
    '「星星的时代」结局，以及菈妮对此的谋划',
  'The Ranni’s Chamber Site of Grace, in her empty room':
    '「菈妮的房间」赐福，在她空荡的房间里',
  'The Age of the Stars ending': '「星星的时代」结局',
  'Rest at the Church of Elleh at night and accept Renna’s gifts':
    '夜里在艾莱教堂休息，接受蕾娜的赠礼',
  'Climb Ranni’s Rise and approach the witch': '登上菈妮魔法师塔，接近魔女',
  'Agree to enter Ranni’s service': '答应进入菈妮的麾下',
  'Speak with her retainers in the tower: Blaidd, Iji and Seluvis':
    '在高塔中与她的随从交谈：布莱泽、伊吉与赛尔维斯',
  'Report back to Ranni; she withdraws to rest': '回去向菈妮复命；她会隐去休息',
  'Find the Fingerslayer Blade in Nokron, Eternal City':
    '在诺克隆·永恒之城找到弑神之刃',
  'Give Ranni the Fingerslayer Blade and take the Carian Inverted Statue':
    '把弑神之刃交给菈妮，取得卡利亚倒转雕像',
  'Use the statue in the Carian Study Hall and claim the Cursemark of Death atop the Divine Tower':
    '使用卡利亚书库的雕像，登上神授塔顶取得死亡咒印',
  'Climb Renna’s Rise, take its portal down to Ainsel River Main and pick up the doll':
    '登上蕾娜魔法师塔，乘传送门下到安瑟尔河主流，拾取人偶',
  'Rest and talk to the doll until Ranni answers through it':
    '休息后与人偶反复交谈，直到菈妮借它回应',
  'Talk to the doll at the Nokstella, Eternal City grace':
    '在「诺克隆斯泰拉·永恒之城」赐福旁与人偶交谈',
  'Talk to the doll at the Nokstella Waterfall Basin grace':
    '在诺克隆斯泰拉瀑布水盆赐福旁与人偶交谈',
  'Defeat the Baleful Shadow; Ranni gives you the Discarded Palace Key':
    '击败邪恶之影；菈妮会给你弃置的宫殿钥匙',
  'Open the chest in the Raya Lucaria Grand Library: the Dark Moon Ring':
    '打开雷亚卢卡利亚大图书馆的宝箱：暗月戒指',
  'Reach the Moonlight Altar and give Ranni the ring beneath the Cathedral of Manus Celes':
    '抵达月光祭坛，在玛努斯·瑟利斯大教堂下将戒指交给菈妮',
  'Talk to Ranni once she awakens': '菈妮苏醒后与她交谈',
  'Pick up the Dark Moon Greatsword where Ranni stood':
    '在菈妮站立处拾取暗月大剑',
  'Talk to the doll at the Ranni’s Chamber grace':
    '在「菈妮的房间」赐福旁与人偶交谈',
  'After the Elden Beast, summon Ranni with her sign: the Age of the Stars':
    '击败艾尔登之兽后，用她的标记召唤菈妮：星星的时代',
  'Meet “Renna” at the Church of Elleh': '在艾莱教堂与「蕾娜」相遇',
  'Talk to the doll on the way through Nokstella':
    '途经诺克隆斯泰拉时与人偶交谈',
  'Collect the Dark Moon Greatsword': '取得暗月大剑',
  'The Age of the Stars': '星星的时代',
  'Defeat Royal Knight Loretta at Caria Manor':
    '在卡利亚庄园击败王室骑士罗蕾塔',
  'Roderika has moved to Roundtable Hold (give her the Memento, or light a grace in Liurnia)':
    '罗德尔莉卡已迁往圆桌厅堂（给她遗物，或在利耶尼亚点亮赐福）',
  'Stormveil Castle': '史东薇尔城',
  'Talk to her once more afterwards, then rest. She leaves for Roundtable Hold.':
    '之后再和她对话一次，然后休息。她会前往圆桌厅堂。',
  'A grieving girl at the Stormhill Shack who becomes the Roundtable’s Spirit Tuner.':
    '风暴山丘小屋中悲痛的少女，后来成为圆桌厅堂的调魂师。',
  'Her Stormhill Shack dialogue about the Memento (dialogue only, no item)':
    '她在风暴山丘小屋关于遗物的对话（仅对话，无物品）',
  'Crimson Hood': '绯红头罩',
  'Roderika’s dialogue about the Dung Eater (dialogue only)':
    '罗德尔莉卡关于食粪者的对话（仅对话）',
  'Hewg’s extra dialogue about your weapon (dialogue only)':
    '修古关于你武器的额外对话（仅对话）',
  'Spirit Tuning: Roderika upgrades your spirit ashes':
    '调魂：罗德尔莉卡强化你的骨灰',
  'Meet Roderika at the Stormhill Shack': '在风暴山丘小屋与罗德尔莉卡相遇',
  'Find the Chrysalids’ Memento in Stormveil Castle':
    '在史东薇尔城找到蛹之遗物',
  'Give Roderika the Memento at the Stormhill Shack':
    '在风暴山丘小屋把遗物交给罗德尔莉卡',
  'Talk to Roderika at Roundtable Hold': '在圆桌厅堂与罗德尔莉卡交谈',
  'Meet Hewg in the Hold’s smithy and ask him about Roderika':
    '在圆桌厅堂的铁匠铺与修古见面，询问罗德尔莉卡',
  'Tell Roderika that Hewg sees a Spirit Tuner’s talent in her':
    '告诉罗德尔莉卡，修古看出了她的调魂天赋',
  'Ask Hewg to watch over her': '请修古照看她',
  'Talk to Roderika in the smithy: Spirit Tuning unlocked':
    '在铁匠铺与罗德尔莉卡交谈：解锁调魂',
  'Pick up the Crimson Hood where the Memento lay': '在遗物所在处拾取绯红头罩',
  'Talk to Hewg, overhear his prayer, then talk to him again':
    '与修古交谈，偷听他的祈祷，再与他谈一次',
  'Have Roderika upgrade any spirit ash to +4':
    '让罗德尔莉卡把任意骨灰强化到 +4',
  'Talk to Roderika and Hewg to receive the Curtsy gesture':
    '与罗德尔莉卡和修古交谈，取得屈膝礼手势',
  'Talk to Roderika each time the Dung Eater comes or goes':
    '食粪者每次进出时都与罗德尔莉卡交谈',
  'Ask Hewg about the god-slaying weapon': '向修古询问那件弑神武器',
  'Talk to Roderika about Hewg, then Hewg about her':
    '与罗德尔莉卡谈修古，再与修古谈她',
  'Upgrade a weapon to +25 (somber +10), then talk to Hewg':
    '把武器强化到 +25（暗色 +10），再与修古交谈',
  'Talk to Roderika and Hewg one last time': '最后与罗德尔莉卡和修古交谈一次',
  'Help Roderika at the Stormhill Shack': '在风暴山丘小屋帮助罗德尔莉卡',
  'Collect the Crimson Hood': '收集绯红头罩',
  'Roderika and the Dung Eater': '罗德尔莉卡与食粪者',
  'Hewg and your weapon': '修古与你的武器',
  'Rogier has passed away in his sleep': '罗杰尔已在睡梦中离世',
  'Stormveil Castle, past the main gate': '史东薇尔城，正门之后',
  'Stormveil Castle, near the Secluded Cell': '史东薇尔城，偏僻牢房附近',
  'Stormveil Castle, below the Liftside Chamber': '史东薇尔城，升降机房间下方',
  'Rogier’s word opens a different way into her service.':
    '罗杰尔的话能为你开启另一条效忠她的途径。',
  'A Tarnished sorcerer investigating the Night of the Black Knives, who points you to the witch Ranni.':
    '调查「黑刀之夜」的褪色者魔法师，指引你去找魔女菈妮。',
  'Meeting Rogier early (dialogue only; his shop reopens at Roundtable Hold)':
    '提前与罗杰尔相遇（仅对话；他的商店会在圆桌厅堂重新开张）',
  'Rogier’s last conversation (dialogue only, no item)':
    '罗杰尔最后的对话（仅对话，无物品）',
  'Rogier’s shop: Ashes of War': '罗杰尔的商店：战灰',
  'Meet Rogier inside Stormveil Castle': '在史东薇尔城内与罗杰尔相遇',
  'Buy an Ash of War from him': '从他处购买一个战灰',
  'Find Rogier at Roundtable Hold': '在圆桌厅堂找到罗杰尔',
  'Tell him Godrick is dead: Rogier’s Rapier': '告诉他葛瑞克已死：罗杰尔的刺剑',
  'Pick up Rogier’s Letter in Stormveil Castle': '在史东薇尔城拾取罗杰尔的信',
  'Find the misshapen corpse beneath Stormveil Castle':
    '在史东薇尔城下找到畸形的尸体',
  'Ask Rogier about the corpse, the Night of the Black Knives and D':
    '向罗杰尔询问那具尸体、黑刀之夜以及 D',
  'Find the Black Knifeprint in the Black Knife Catacombs':
    '在黑刀地下墓地找到黑刀印痕',
  'Lend Rogier the Black Knifeprint': '把黑刀印痕借给罗杰尔',
  'Get the knifeprint back with his findings': '带着他的发现取回刀印',
  'Ask Rogier where to find the witch Ranni': '向罗杰尔打听魔女菈妮的下落',
  'Speak to Ranni at her Rise about the cursemark':
    '在她的魔法师塔与菈妮谈死亡咒印',
  'Tell Rogier what Ranni did with her cursemark':
    '告诉罗杰尔菈妮用咒印做了什么',
  'Talk to Rogier once more before he sleeps': '在罗杰尔入睡前再与他谈一次',
  'After a few rests, take Rogier’s gear and letter from his body':
    '休息几次后，从他的遗体上取走罗杰尔的装备与信',
  'Meet Rogier in Stormveil Castle': '在史东薇尔城与罗杰尔相遇',
  'Find Rogier’s Letter in Stormveil Castle': '在史东薇尔城找到罗杰尔的信',
  'Rogier’s last words': '罗杰尔最后的遗言',
  'Buy it from Boggart, or take it from his body':
    '从波格特处购买，或从他的尸体上取得',
  'Reach the Manor: take Rya’s hand, or join Tanith':
    '抵达官邸：握住蕾亚的手，或加入塔妮丝',
  'Defeat the Godskin Noble in the Temple of Eiglay':
    '在艾格雷教堂击败神皮贵族',
  'Talk to Tanith twice after Rykard’s defeat':
    '拉卡德被击败后与塔妮丝对话两次',
  'Patches, Diallos and Bernahl have all left the Manor':
    '帕奇斯、迪亚罗斯与贝纳尔都已离开官邸',
  'Under the pavilion near the Boilprawn Shack': '煮虾小屋附近的凉亭下',
  'Or at the lower Lux Ruins once you are on the Altus Plateau':
    '或者在你已抵达亚坛高原后，到较低的卢克斯遗迹',
  'Temple of Eiglay, Volcano Manor': '艾格雷教堂，火山官邸',
  'A side room deeper in the Volcano Manor dungeon': '火山官邸地牢更深处的侧室',
  'Give it before defeating Rykard to be safe.':
    '为保险起见，在击败拉卡德之前交给他。',
  'A girl in Liurnia who lures Tarnished to the Volcano Manor and hides what she is.':
    '利耶尼亚的少女，诱骗褪色者前往火山官邸，隐瞒自己的真实身份。',
  'Volcano Manor Invitation and her ride to the Manor':
    '火山官邸的邀请函，以及她带你前往官邸',
  'A ride straight to the Volcano Manor': '直通火山官邸的一程',
  'Meet Rya in Liurnia and agree to find her necklace':
    '在利耶尼亚与蕾亚相遇，答应帮她找项链',
  'Get Rya’s Necklace from Boggart': '从波格特处取得蕾亚的项链',
  'Give Rya her necklace back': '把项链还给蕾亚',
  'Talk to her again to hear where she will wait': '再与她交谈，听她会在哪里等',
  'Find her near the Grand Lift of Dectus and take her hand':
    '在迪克达斯大升降机附近找到她，牵起她的手',
  'Talk to Rya in the Volcano Manor drawing room': '在火山官邸客厅与蕾亚交谈',
  'After your first contract, hear her worry about strange noises':
    '完成第一次契约后，听她担心奇怪的声响',
  'Find Rya in her serpent form and talk to her twice':
    '在蕾亚的蛇形形态下与她交谈两次',
  'After your second contract, talk to her in human form':
    '完成第二次契约后，与她的人形交谈',
  'Go through the hidden wall beside her room and reach the prison town':
    '穿过她房间旁的暗墙，抵达牢狱城',
  'Tell Rya what you found': '告诉蕾亚你的发现',
  'Get the Serpent’s Amnion past the Godskin Noble': '经过神皮贵族取得蛇的羊膜',
  'Give Rya the Serpent’s Amnion': '把蛇的羊膜交给蕾亚',
  'Find Rya in the Manor’s dungeon and hear her out':
    '在官邸地牢找到蕾亚，听她说完',
  'Kill Rya in her cell': '在牢房中杀死蕾亚',
  'Tell Tanith about Rya and get the Tonic of Forgetfulness':
    '把蕾亚的事告诉塔妮丝，取得忘却药',
  'Give Rya the tonic: she falls asleep': '把药交给蕾亚：她会睡去',
  'Once Rykard is dead and the Manor has emptied, talk to her in the drawing room':
    '拉卡德死后官邸空荡，在客厅与她交谈',
  'Rest, then collect what she left behind': '休息后，收集她留下的东西',
  'Refuse her request and walk away': '拒绝她的请求并离开',
  'After Rykard falls, talk to her one last time':
    '拉卡德倒下后，最后与她交谈一次',
  'Rest: she is gone, leaving a letter behind': '休息：她已离去，留下一封信',
  'What becomes of Rya': '蕾亚的结局',
  'Grant her wish and kill her': '实现她的愿望并杀死她',
  'Give her Tanith’s Tonic of Forgetfulness': '把塔妮丝的忘却药交给她',
  'Leave her be': '放过她',
  'Rya’s invitation in Liurnia': '利耶尼亚的蕾亚邀请函',
  'Ask Seluvis about Nokron and take his Introduction':
    '向赛尔维斯询问诺克隆，并取得他的介绍信',
  'Find Primeval Sorcerer Azur on Mt. Gelmir and take Comet Azur':
    '在盖尔米尔山找到原始魔法师亚兹勒并取得彗星阿兹尔',
  'Azur sits by the Primeval Sorcerer Azur grace on Mt. Gelmir':
    '亚兹勒就坐在盖尔米尔山的「原始魔法师亚兹勒」赐福旁',
  'She then asks you to visit her real body.': '之后她请你去见她的真身。',
  'Witchbane Ruins, Weeping Peninsula (cellar)': '巫术废墟，哭嚎半岛（地窖）',
  'Seluvis’s hidden puppet room, under the illusory floor at the Three Sisters':
    '赛尔维斯的隐藏人偶室，在三人组下方的幻影地板下',
  'Jerren drops his armor.': '杰廉会掉落他的护甲。',
  'By the Primeval Sorcerer Azur grace, Mt. Gelmir':
    '在盖尔米尔山的「原始魔法师亚兹勒」赐福旁',
  'An exiled sorceress in a Limgrave cellar who wants the primeval current restored, and a body to escape her own.':
    '宁姆格福地窖中被流放的魔法师，想让原始辉石流重新流动，也想换一副身躯逃离自己。',
  'Her talk about Radahn’s power, and Seluvis’s errand':
    '她关于拉塔恩力量的谈话，以及赛尔维斯的差事',
  'Azur’s and Lusat’s armor sets (Azur’s also appears after the Jerren fight)':
    '亚兹勒与卢瑟特的护甲套装（亚兹勒的套装在杰廉之战后也会出现）',
  'Sellen’s sorcery shop (more stock for Royal House, Academy and Conspectus scrolls)':
    '瑟濂的魔法商店（交付王室、学院与集会卷轴后存货更多）',
  'Shard Spiral in her shop': '她店里的碎片螺旋',
  'Meet Sellen in the Waypoint Ruins cellar': '在中转废墟地窖与瑟濂会面',
  'Ask to learn sorcery and become her apprentice':
    '请求学习魔法，成为她的徒弟',
  'Show her Seluvis’s letter and hear about Radahn':
    '给她看赛尔维斯的信，听她讲拉塔恩',
  'Learn Comet Azur from Azur on Mt. Gelmir, then show it to Sellen':
    '在盖尔米尔山向亚兹勒学习彗星阿兹尔，再演示给瑟濂看',
  'Hear her story': '听她的故事',
  'Promise to help restore the primeval current': '答应帮助恢复原始辉石流',
  'Ask about her favor and take the Sellian Sealbreaker':
    '询问她的护符，取得塞利亚破封器',
  'Unseal Master Lusat in the Sellia Hideaway':
    '在塞利亚隐居所解除卢瑟特的封印',
  'Tell Sellen where Lusat was': '告诉瑟濂卢瑟特的下落',
  'Find Sellen’s real body at the Witchbane Ruins': '在巫术废墟找到瑟濂的真身',
  'Accept Sellen’s Primal Glintstone': '接受瑟濂的原始辉石',
  'Place the glintstone in the puppet in Seluvis’s hidden room':
    '把辉石放进赛尔维斯密室的人偶里',
  'Help Sellen defeat Witch-Hunter Jerren': '帮助瑟濂击败猎巫人杰廉',
  'Talk to Sellen inside the Academy': '在学院内与瑟濂交谈',
  'Talk to her again for the Glintstone Kris': '再与她交谈，取得辉石克里斯',
  'Find Sellen transformed beside the library': '在图书馆旁找到变形的瑟濂',
  'Pick up the Witch’s Glintstone Crown beside her':
    '在她身旁拾取魔女的辉石头冠',
  'Take Azur’s armor where he sat on Mt. Gelmir':
    '在盖尔米尔山亚兹勒坐过的地方取走他的护甲',
  'Take Lusat’s armor in the Sellia Hideaway': '在塞利亚隐居所取走卢瑟特的护甲',
  'Side with Sellen and defeat Jerren': '站在瑟濂一边，击败杰廉',
  'Side with Jerren and defeat Sellen': '站在杰廉一边，击败瑟濂',
  'Show Sellen the letter of introduction from Seluvis':
    '给瑟濂看赛尔维斯的介绍信',
  'Loot the primeval sorcerers’ bodies': '搜刮原始魔法师们的遗体',
  'Seluvis has died (Ranni has the Fingerslayer Blade or drank his draught)':
    '赛尔维斯已死（菈妮已拿到弑神之刃，或喝下他的药）',
  'Hear from Blaidd at the Siofra River': '在希芙拉河听布莱泽说',
  'Give the potion to Nepheli or the Dung Eater, or let Gideon dispose of it':
    '把药交给涅斐丽或食粪者，或让基甸处理掉它',
  'He wants Nepheli to drink it. Delivering it isn’t needed for the rest of his questline.':
    '他想让涅斐丽喝下它。不交付也不影响他任务线的其余部分。',
  'Altus Plateau': '亚坛高原',
  'Giving it to Ranni turns her hostile (absolvable at the Church of Vows) and gets Seluvis killed.':
    '把它交给菈妮会让她敌对（可在誓约教堂赎罪），并导致赛尔维斯被杀。',
  'Ranni’s scheming preceptor, a puppeteer with a potion for everyone and a plot of his own.':
    '菈妮那心怀算计的教师，一个给所有人都备了药的人偶师，也有自己的图谋。',
  'A new puppet in Seluvis’s shop (Dolores the Sleeping Arrow Puppet or Dung Eater Puppet)':
    '赛尔维斯店里的新人偶（「沉睡之箭 多洛莉丝」或「食粪者」人偶）',
  'Amber Draught (only good for betraying Ranni)': '琥珀药（只对背叛菈妮有用）',
  'Seluvis’s shop: Carian and glintstone sorceries':
    '赛尔维斯的商店：卡利亚与辉石魔法',
  'Dolores the Sleeping Arrow Puppet in his shop (potion to Nepheli) or the Dung Eater Puppet (potion to the Dung Eater)':
    '他店里的「沉睡之箭 多洛莉丝」人偶（把药给涅斐丽），或「食粪者」人偶（把药给食粪者）',
  'A free puppet: Finger Maiden Therolina Puppet or Jarwight Puppet':
    '免费人偶：「指头女巫 瑟萝莉娜」人偶或「壶战士」人偶',
  'Seluvis’s puppet stock, paid in Starlight Shards':
    '赛尔维斯的人偶存货，以星光碎片支付',
  'Talk to Seluvis’s spirit at Ranni’s Rise':
    '在菈妮魔法师塔与赛尔维斯的亡灵交谈',
  'After Seluvis dies, take his gear from his Rise':
    '赛尔维斯死后，从他的魔法师塔取走他的装备',
  'Visit Seluvis at his Rise': '在他的魔法师塔拜访赛尔维斯',
  'Give the potion to Nepheli or the Dung Eater (or hand it to Gideon), then return to Seluvis':
    '把药交给涅斐丽或食粪者（或交给基甸），然后回到赛尔维斯处',
  'Find the hidden puppet room beneath the Three Sisters':
    '在三人组下方找到隐藏的人偶室',
  'Ask Seluvis about his chambers and pick a puppet':
    '向赛尔维斯询问他的房间并挑选一个人偶',
  'Collect Starlight Shards until he sells puppets':
    '收集星光碎片，直到他开始出售人偶',
  'Buy both puppets he offers': '把他提供的两个人偶都买下',
  'Hear Seluvis’s scheme and agree to help': '听赛尔维斯的图谋并答应帮忙',
  'Find the Amber Starlight': '找到琥珀星光',
  'Give Seluvis the Amber Starlight': '把琥珀星光交给赛尔维斯',
  'Rest, then take the Amber Draught from Seluvis':
    '休息后，从赛尔维斯处取得琥珀药',
  'Loot Seluvis’s body once he is dead': '赛尔维斯死后搜刮他的遗体',
  'Seluvis’s letter of introduction': '赛尔维斯的介绍信',
  'Deliver the potion and report back': '送达药水后回去复命',
  'Take the Amber Draught': '取走琥珀药',
  'Get the Dancer’s Castanets from Patches at the Shaded Castle':
    '在暗影城塞从帕奇斯那里取得舞娘的响板',
  'Reach the Manor through Rya, or on foot from Mt. Gelmir.':
    '通过蕾亚进入官邸，或从盖尔米尔山步行过去。',
  'Refusing the first time is fine: talk to her again.':
    '第一次拒绝没关系：再和她谈一次。',
  'Picking up the letter is what moves her story on.':
    '拾起那封信才会推动她的故事。',
  'Red invasion sign near the Divine Tower of Limgrave bridge':
    '宁姆格福神授塔桥附近的红色入侵标记',
  'Red invasion sign on the Altus Plateau': '亚坛高原的红色入侵标记',
  'Red invasion sign in the Mountaintops of the Giants':
    '巨人山顶的红色入侵标记',
  'Accepting takes you straight to his chamber. Declining is fine: walk there instead.':
    '接受会直接把你送到他的房间。拒绝也没关系：自己走过去。',
  'Give her the castanets first: this ends her questline. Rest to find her set where she sat.':
    '先交响板：这会终结她的任务线。休息后可在她坐过的地方找到她的套装。',
  'The Volcano Manor’s lady, who recruits you to hunt Tarnished for Lord Rykard.':
    '火山官邸的女主人，招募你为拉卡德大人猎杀褪色者。',
  'Magma Shot, Serpentbone Blade, Taker’s Cameo and an audience with Rykard':
    '熔岩射击、蛇骨刀、夺取者浮雕，以及觐见拉卡德',
  'Consort set and Aspects of the Crucible: Breath': '妃子套装与「坩埚之息」',
  'A direct route to Rykard’s chamber (if you accept)':
    '直通拉卡德房间的路线（若你接受）',
  'Meet Tanith in the Volcano Manor': '在火山官邸与塔妮丝相遇',
  'Accept her offer and join the Volcano Manor': '接受她的邀请，加入火山官邸',
  'Take the first contract letter from the drawing-room table':
    '从客厅桌上取走第一封契约信',
  'Invade and kill Old Knight Istvan in Limgrave':
    '在宁姆格福入侵并杀死老骑士伊斯特万',
  'Report to Tanith for the Magma Shot': '向塔妮丝复命，取得熔岩射击',
  'Invade and kill Rileigh the Idle on the Altus Plateau':
    '在亚坛高原入侵并杀死「闲散者」莱利',
  'Report to Tanith for the Serpentbone Blade': '向塔妮丝复命，取得蛇骨刀',
  'Invade and kill Juno Hoslow in the Mountaintops of the Giants':
    '在巨人山顶入侵并杀死朱诺·霍斯劳',
  'Report to Tanith for the Taker’s Cameo and her offer to meet Rykard':
    '向塔妮丝复命，取得夺取者浮雕，以及她引荐觐见拉卡德的提议',
  'Answer her offer of an audience with Lord Rykard':
    '回应她觐见拉卡德大人的提议',
  'Talk to Tanith after Rykard falls': '拉卡德倒下后与塔妮丝交谈',
  'Talk to her again: she means to stay with her lord':
    '再与她交谈：她打算留在主人身边',
  'Find Tanith in Rykard’s chamber and talk to her':
    '在拉卡德的房间找到塔妮丝并交谈',
  'Strike Tanith down in Rykard’s chamber': '在拉卡德的房间击杀塔妮丝',
  'Defeat the knight who avenges her': '击败为她复仇的骑士',
  'Give her the Dancer’s Castanets from Patches':
    '把帕奇斯那里的舞娘响板交给她',
  'Carry out the Volcano Manor contracts': '完成火山官邸的各项契约',
  'Fight Tanith and her guard': '与塔妮丝和她的守卫交战',
  'Get the Black Syrup from Moore': '从摩尔处取得黑色糖浆',
  'Defeat the Golden Hippopotamus, enter the Shadow Keep’s Church District, or reach the Fissure Depths grace':
    '击败黄金河马、进入幽影城教堂区，或抵达龟裂深处赐福',
  'His move there is what’s saved, not the conversation.':
    '被保存下来的是他迁往那里，而不是那段对话。',
  'Four sips are enough; six exhaust her dialogue.':
    '四次就够；六次会把她的对话耗尽。',
  'Enir-Ilim, before the Divine Gate': '艾尼尔·伊利姆，神门之前',
  'Enir-Ilim, near the entrance': '艾尼尔·伊利姆，入口附近',
  'A poisoner from the Pillar Path Cross searching the Land of Shadow for St. Trina.':
    '柱路十字的一位用毒者，为寻找圣特莉娜而走遍幽影地。',
  'Thiollier’s Concoction (the Dragon Priestess’s other ending needs it)':
    '蒂奥利耶的调配药（龙之女祭司的另一结局需要它）',
  'Thiollier’s help against the Putrescent Knight':
    '蒂奥利耶对抗腐化骑士的助战',
  'Pointing Thiollier to St. Trina yourself':
    '由你亲自把蒂奥利耶指引向圣特莉娜',
  'Thiollier’s help in Enir-Ilim, then his Hidden Needle and garb':
    '蒂奥利耶在艾尼尔·伊利姆的助战，之后是他的隐针与衣装',
  'Thiollier’s shop': '蒂奥利耶的商店',
  'Bring him Moore’s Black Syrup and say you’re weary of life: Thiollier’s Concoction':
    '把摩尔的黑色糖浆带给他，说你厌倦了活着：蒂奥利耶的调配药',
  'Talk to him at the Pillar Path Cross once Miquella’s charm is broken':
    '米凯拉魅惑解除后，在柱路十字与他交谈',
  'Hear him out about his search for St. Trina': '听他说完寻找圣特莉娜的事',
  'Summon him for the Putrescent Knight in the Stone Coffin Fissure':
    '在石棺裂缝召唤他对抗腐化骑士',
  'Find St. Trina in the cave behind the Putrescent Knight’s arena':
    '在腐化骑士场地后的洞穴里找到圣特莉娜',
  'If he hasn’t found her yet, tell Thiollier where St. Trina is':
    '若他还没找到她，告诉蒂奥利耶圣特莉娜的位置',
  'Speak to Thiollier beside St. Trina': '在圣特莉娜身旁与蒂奥利耶交谈',
  'Talk to St. Trina and imbibe her nectar until you hear her voice':
    '与圣特莉娜交谈，饮下她的花蜜，直到听见她的声音',
  'Pass St. Trina’s words on to Thiollier, twice':
    '把圣特莉娜的话转告蒂奥利耶，两次',
  'Rest, then defeat Thiollier’s invasion in the Garden of Deep Purple: St. Trina’s Smile':
    '休息后击败深紫花园中蒂奥利耶的入侵：圣特莉娜的微笑',
  'Speak to Thiollier in St. Trina’s room once more':
    '在圣特莉娜的房间再与蒂奥利耶交谈一次',
  'Summon Thiollier against Miquella’s Faithful':
    '召唤蒂奥利耶对抗米凯拉的信徒',
  'Summon him again for Promised Consort Radahn':
    '再召唤他对抗「约定的妃子」拉塔恩',
  'Pick up Thiollier’s Hidden Needle and garb near Enir-Ilim’s entrance':
    '在艾尼尔·伊利姆入口附近拾取蒂奥利耶的隐针与衣装',
  'Return to St. Trina after Radahn: St. Trina’s Blossom':
    '拉塔恩之后回到圣特莉娜处：圣特莉娜之花',
  'Thiollier’s Concoction': '蒂奥利耶的调配药',
  'Thiollier against the Putrescent Knight': '蒂奥利耶对抗腐化骑士',
  'Tell Thiollier where St. Trina is': '告诉蒂奥利耶圣特莉娜的位置',
  'Thiollier in Enir-Ilim': '艾尼尔·伊利姆的蒂奥利耶',
  'Defeat the Putrescent Knight': '击败腐化骑士',
  'Find the second Academy Glintstone Key inside Raya Lucaria (the first is behind Glintstone Dragon Smarag)':
    '在雷亚卢卡利亚内部找到第二把学院辉石钥匙（第一把在辉石龙史玛拉格身后）',
  'Church of Irith': '伊利斯教堂',
  'A destitute academy sorcerer at the Church of Irith, locked out of Raya Lucaria without a key.':
    '伊利斯教堂一位穷困的学院魔法师，没有钥匙被挡在雷亚卢卡利亚门外。',
  'His memories of Sellen': '他关于瑟濂的回忆',
  'Thops’s sorcery shop': '托普斯的魔法商店',
  'Meet Thops at the Church of Irith': '在伊利斯教堂与托普斯相遇',
  'Give him 10 runes': '给他 10 个卢恩',
  'Ask him about the Academy Glintstone Key': '向他询问学院辉石钥匙',
  'Ask him about Sorceress Sellen': '向他询问魔法师瑟濂',
  'Find a second Academy Glintstone Key inside Raya Lucaria and bring it to him':
    '在雷亚卢卡利亚内部找到第二把学院辉石钥匙并交给他',
  'Give Thops the second key': '把第二把钥匙交给托普斯',
  'Find his body outside the Schoolhouse Classroom': '在教室外找到他的遗体',
  'Ask Thops about Sellen': '向托普斯询问瑟濂',
  'Reach Roundtable Hold': '抵达圆桌厅堂',
  'Varré has moved to Rose Church': '瓦雷已迁往蔷薇教堂',
  'Skippable: he moves to Rose Church once you see the Two Fingers, met or not.':
    '可跳过：你见到双指后他就会迁往蔷薇教堂，无论是否见过他。',
  'Varré then leaves the First Step for Rose Church in Liurnia.':
    '之后瓦雷会离开第一步，前往利耶尼亚的蔷薇教堂。',
  'Rose Church, southwestern Liurnia': '蔷薇教堂，利耶尼亚西南',
  'Rose Church': '蔷薇教堂',
  'Magnus’s invasion sign at Writheblood Ruins is the offline route.':
    '扭血废墟的玛格努斯入侵标记是离线路线。',
  'Refusing once is fine: rest and he asks again.':
    '拒绝一次没关系：休息后他会再问。',
  'He dies and leaves his belongings by the sign.': '他会死，遗物留在标记旁。',
  'A Bloody Finger surgeon at the First Step who recruits you into the Lord of Blood’s service.':
    '第一步的鲜血手指外科医生，招募你为鲜血君王效力。',
  'His conversation about joining the Roundtable': '他关于加入圆桌厅堂的对话',
  'The Bravo! gesture': '「太棒了！」手势',
  'Meet Varré by the First Step': '在第一步与瓦雷相遇',
  'Tell Varré whether you mean to join the Roundtable':
    '告诉瓦雷你是否打算加入圆桌厅堂',
  'With a Great Rune, ask Enia to see the Two Fingers':
    '持有大卢恩，请恩雅让你见双指',
  'Talk to Varré at Rose Church': '在蔷薇教堂与瓦雷交谈',
  'Find his bloody message where he first stood and take the gesture':
    '在他最初站立处找到他的血书，取得手势',
  'Accept the Festering Bloody Finger': '接受溃烂的鲜血手指',
  'Prove yourself: win three invasions, or defeat Magnus the Beast Claw at Writheblood Ruins':
    '证明自己：赢下三场入侵，或在扭血废墟击败兽爪玛格努斯',
  'Report back and accept the Lord of Blood’s Favor':
    '回去复命，接受鲜血君王的恩宠',
  'Soak the favor in a maiden’s blood (Church of Inhibition or Chapel of Anticipation)':
    '用少女的血浸泡护符（禁忌教堂或预兆教堂）',
  'Bring the soaked favor back: Pureblood Knight’s Medal':
    '把浸泡过的护符带回去：纯血骑士勋章',
  'Use the medal, then take Varré’s red sign near Dynasty Mausoleum Midpoint and defeat him':
    '使用勋章，接取王朝陵寝中段附近瓦雷的红色标记并击败他',
  'Talk to the dying Varré by his sign, twice':
    '在他标记旁与濒死的瓦雷交谈，两次',
  'Talk to Varré after reaching Roundtable Hold': '抵达圆桌厅堂后与瓦雷交谈',
  'Read Varré’s message near the First Step': '在第一步附近读瓦雷的留言',
  'Obtain a Great Rune': '取得一枚大卢恩',
  'Ringing the Dheo bell first also counts: Ymir hands out the next map either way.':
    '先敲响迪奥之钟也算数：无论哪种方式，尤弥尔都会给出下一张地图。',
  'Finger Ruins of Dheo, Hinterland (past the Shadow Keep’s back gate)':
    '迪奥指头遗迹，腹地（幽影城后门之外）',
  'Rest afterwards: Ymir leaves his throne.':
    '之后休息：尤弥尔会离开他的王座。',
  'Leaves no saved trace (the throne switch flag resets on load). Confirmed by the next steps.':
    '不留下存档痕迹（王座开关的标志会在读取时重置）。由后续步骤确认。',
  'Finger Ruins of Miyr, below the cathedral': '米尔指头遗迹，大教堂之下',
  'Pulling the switch under the throne earlier brings her invasion to the cathedral instead.':
    '若提前拉动王座下的开关，她的入侵会改在教堂发生。',
  'Finger Birthing Grounds, through the hanging bell in Miyr':
    '指头孕育地，穿过米尔悬挂的钟',
  'The High Priest of the Cathedral of Manus Metyr, who sends you to ring the sacred bells of the Finger Ruins.':
    '玛努斯·瑟利斯大教堂的大祭司，派你去敲响指头遗迹的圣钟。',
  'Ymir’s dialogue about Jolán': '尤弥尔关于乔兰的对话',
  'Ymir’s graveyard conversation': '尤弥尔在墓地的对话',
  'Ymir’s shop (sorceries)': '尤弥尔的商店（魔法）',
  'Meet Count Ymir in the Cathedral of Manus Metyr: the Hole-Laden Necklace and the first Ruins Map':
    '在玛努斯·瑟利斯大教堂与尤弥尔伯爵会面：得到破洞项链与第一张遗迹地图',
  'Ring the sacred bell at the Finger Ruins of Rhia with the necklace':
    '带着项链在里亚指头遗迹敲响圣钟',
  'Talk to Ymir to learn more about Jolán': '与尤弥尔交谈，了解更多乔兰的事',
  'Talk to Ymir: the second Ruins Map and Beloved Stardust':
    '与尤弥尔交谈：第二张遗迹地图与「挚爱的星尘」',
  'Hear Ymir speaking in the cathedral’s western graveyard, then talk to him':
    '在大教堂西侧墓地听尤弥尔说话，然后与他交谈',
  'Ring the sacred bell at the Finger Ruins of Dheo in the Hinterland':
    '在腹地的迪奥指头遗迹敲响圣钟',
  'Talk to Ymir: the third Ruins Map': '与尤弥尔交谈：第三张遗迹地图',
  'Examine Ymir’s empty throne and climb down to the Finger Ruins of Miyr':
    '调查尤弥尔空荡的王座，下到米尔指头遗迹',
  'Defeat Swordhand of Night Anna’s invasion in the Finger Ruins of Miyr: Claws of Night':
    '在米尔指头遗迹击败「夜之剑手 安娜」的入侵：夜之爪',
  'Ring the bell in Miyr and defeat Metyr, Mother of Fingers':
    '在米尔敲响钟声，击败「指头之母」米特尔',
  'Examine the throne again: beat Jolán’s invasion, then Count Ymir, Mother of Fingers':
    '再次调查王座：击败乔兰的入侵，再击败「指头之母」尤弥尔伯爵',
  'Pick up the Cherishing Fingers sorcery in the cathedral’s western graveyard':
    '在大教堂西侧的墓地拾取「珍爱指头」魔法',
  'Ask Ymir about Jolán': '向尤弥尔询问乔兰',
  'Ymir in the western graveyard': '西侧墓地里的尤弥尔',
  'Outside Murkwater Cave': '暗水洞外',
  'Second Church of Marika, Altus Plateau': '玛莉卡第二教堂，亚坛高原',
  'Pick up the sword he leaves beside him.': '拾起他留在身旁的那把剑。',
  'A hunter of Bloody Fingers who keeps crossing your path, chasing the invader Eleonora.':
    '一位屡次与你交错的鲜血手指猎人，正在追查入侵者艾蕾欧诺拉。',
  'His warning about Agheel and the Church of Dragon Communion':
    '他关于阿格希尔与龙之交流教堂的警告',
  'Meet Yura northeast of the Seaside Ruins grace':
    '在海边遗迹赐福东北与尤拉相遇',
  'Defeat Agheel (Yura can be summoned), then hear him out about the Church of Dragon Communion':
    '击败阿格希尔（可召唤尤拉），然后听他说龙之交流教堂的事',
  'Defeat the Bloody Finger Nerijus who invades near Murkwater Cave':
    '击败在暗水洞附近入侵的鲜血手指涅利乌斯',
  'Talk to Yura north of Murkwater Cave': '在暗水洞以北与尤拉交谈',
  'Touch Yura’s red sign north of the Main Academy Gate and kill the Ravenmount Assassin':
    '触碰学院正门以北尤拉的红色标记，击杀乌鸦坐骑刺客',
  'Talk to Yura afterwards, twice': '之后与尤拉交谈，两次',
  'Find the wounded Yura near the Second Church of Marika':
    '在玛莉卡第二教堂附近找到受伤的尤拉',
  'Answer Eleonora’s sign nearby and defeat her':
    '回应附近艾蕾欧诺拉的标记并击败她',
  'Meet Yura before Agheel falls': '在阿格希尔倒下前与尤拉相遇',
  'Defeat Flying Dragon Agheel': '击败飞龙阿格希尔',
};
