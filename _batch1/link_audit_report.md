# 香槟比价站 · 链接可达性审计报告

> 测试时间：2026-12-13　|　URL 总数：225　|　直连：225　|　代理重测：55

## 一、总体统计
| 分类 | 数量 | 占比 |
|---|---|---|
| A 正常可达 | 156 | 69.3% |
| C 失效404 | 14 | 6.2% |
| D 反爬挑战 | 53 | 23.6% |
| E 需VPN/代理 | 1 | 0.4% |
| F 彻底不可达 | 1 | 0.4% |

### 按渠道分（购买 / 非购买）
| 渠道 | 总数 | 正常(A/A-慢/B/G) | 问题(C/D/E/F) |
|---|---|---|---|
| 购买渠道 | 181 | 126 | 55 |
| 非购买渠道 | 31 | 30 | 1 |
| 聚合搜索页 | 13 | 0 | 13 |

## 二、按域名分组统计
| 域名 | 条数 | 分类分布 | 主要问题 |
|---|---|---|---|
| lyndhurstwine.com | 22 | A:21 C:1 | 商品已下架或 url 已废弃 |
| vintagegrandcru.com | 22 | D:22 | 反爬挑战，curl 无法通过但站点可访问 |
| burgundycave.com | 21 | A:11 C:10 | 商品已下架或 url 已废弃 |
| twomoreglasses.com | 21 | D:13 A:7 E:1 | 403 拒绝（可能反爬或地域限制） |
| hkonlinewineshop.com | 20 | A:19 C:1 | 商品已下架或 url 已废弃 |
| millesima.com.hk | 15 | A:14 C:1 | 商品已下架或 url 已废弃 |
| search.jd.com | 12 | A:12 | — |
| price.com.hk | 12 | D:12 | 反爬挑战，curl 无法通过但站点可访问 |
| item.jd.com | 9 | A:9 | — |
| ginsbergchan.com | 7 | A:7 | — |
| hk.maisonone.com | 6 | A:6 | — |
| thevintageclub.hk | 6 | A:6 | — |
| rngwine.com | 5 | A:5 | — |
| openbottle.com.hk | 4 | A:4 | — |
| winepleasehk.com | 4 | A:4 | — |
| dir.jd.com | 3 | A:3 | — |
| 95bd.com | 2 | A:2 | — |
| baidu.com | 2 | A:2 | — |
| cellar-door.wine | 2 | C:1 A:1 | 商品已下架或 url 已废弃 |
| eastpowerhk.com | 2 | A:2 | — |
| kingswine.hk | 2 | A:2 | — |
| jebsenwinesandspirits.com | 2 | D:2 | 403 拒绝（可能反爬或地域限制） |
| majorcellar.com | 2 | A:2 | — |
| s.taobao.com | 2 | A:2 | — |
| solera.com.hk | 2 | A:2 | — |
| billiondf.com | 1 | A:1 | — |
| 12-bottles.odoo.com | 1 | A:1 | — |
| cuvees.com | 1 | A:1 | — |
| cbtwines.co | 1 | A:1 | — |
| hk.ackerwines.com | 1 | D:1 | 反爬挑战，curl 无法通过但站点可访问 |
| am730.com.hk | 1 | F:1 | 连接失败(conn_refused) |
| hkliquorstore.com | 1 | A:1 | — |
| m.smzdm.com | 1 | A:1 | — |
| m.yohohongkong.com | 1 | D:1 | 403 拒绝（可能反爬或地域限制） |
| pinpai.smzdm.com | 1 | A:1 | — |
| shop.theclub.com.hk | 1 | A:1 | — |
| sogo.com.hk | 1 | A:1 | — |
| sovy-net.com | 1 | A:1 | — |
| tencellars.hk | 1 | A:1 | — |
| wine-searcher.com | 1 | D:1 | 反爬挑战，curl 无法通过但站点可访问 |
| winesinfo.com | 1 | D:1 | 反爬挑战，curl 无法通过但站点可访问 |
| ycscellars.com | 1 | A:1 | — |
| yohohongkong.com | 1 | A:1 | — |

## 三、香港站 VPN 专项
**本轮测试环境：代理 `127.0.0.1:9958` 可用，直连香港站均正常**

- E 类为 0 不代表所有用户都能直连：某些运营商/地区可能需 VPN。
- 如后续有用户反馈香港站打不开，建议单独排查该地区网络。

| 域名 | 直连 | 代理 | 判定 |
|---|---|---|---|

## 四、需重点处理
### P0 · 购买渠道问题
| card_id | 来源 | url | 分类 | 原因 | 建议 |
|---|---|---|---|---|---|
| krug-grande-cuvee | variants.oth | https://burgundycave.com/products/krug-grande-cuvee-162eme-edition-2006-base | C | 商品已下架或 url 已废弃 | 换源或删链 |
| krug-grande-cuvee | variants.oth | https://burgundycave.com/products/krug-grande-cuvee-164-eme-edition-2008-base | C | 商品已下架或 url 已废弃 | 换源或删链 |
| krug-grande-cuvee | variants.oth | https://burgundycave.com/products/krug-grande-cuvee-165eme-edition-2009-base | C | 商品已下架或 url 已废弃 | 换源或删链 |
| krug-vintage | hk_offers+va | https://burgundycave.com/products/krug-vintage-brut-2006 | C | 商品已下架或 url 已废弃 | 换源或删链 |
| krug-vintage | hk_offers+va | https://burgundycave.com/products/krug-vintage-brut-2013 | C | 商品已下架或 url 已废弃 | 换源或删链 |
| krug-vintage | hk_offers+va | https://burgundycave.com/products/krug-vintage-brut-gift-box-2011 | C | 商品已下架或 url 已废弃 | 换源或删链 |
| louis-roederer-cristal-2005 | hk_offers | https://burgundycave.com/products/louis-roederer-cristal-2005 | C | 商品已下架或 url 已废弃 | 换源或删链 |
| louis-roederer-cristal-2006 | hk_offers | https://burgundycave.com/products/louis-roederer-cristal-2006 | C | 商品已下架或 url 已废弃 | 换源或删链 |
| louis-roederer-cristal | hk_offers | https://burgundycave.com/products/louis-roederer-cristal-gift-box-1999 | C | 商品已下架或 url 已废弃 | 换源或删链 |
| perrier-jouet-belle-epoque | variants.oth | https://burgundycave.com/products/perrier-jouet-belle-epoque-fleur-de-champagne- | C | 商品已下架或 url 已废弃 | 换源或删链 |
| deutz-amour-de-deutz-2013 | hk+hk_offers | https://cellar-door.wine/products/champagne-deutz-cuvee-amour-de-deutz-blanc-de- | C | 商品已下架或 url 已废弃 | 换源或删链 |
| salon-le-mesnil | hk+hk_offers | https://hkonlinewineshop.com/products/salon-2013 | C | 商品已下架或 url 已废弃 | 换源或删链 |
| louis-roederer-collection-242 | hk_offers | https://www.millesima.com.hk/champagne-louis-roederer-collection-242.html | C | 商品已下架或 url 已废弃 | 换源或删链 |
| laurent-perrier-grand-siecle | variants.oth | https://lyndhurstwine.com/products/laurent-perrier-grand-siecle-n26-nv-1x75cl | C | 商品已下架或 url 已废弃 | 换源或删链 |
| laurent-perrier-grand-siecle | hk | https://twomoreglasses.com/products/laurent-perrier-grand-siecle-n25-nv-1x75cl | E | 需代理/VPN；代理→200 (2516ms) | 换源或删链 |

### P2 · 非购买渠道问题（不阻塞核心功能）
| 域名 | 条数 | 分类 | 建议 |
|---|---|---|---|
| price.com.hk | 12 | D | 不处理，浏览器可访问 |
| am730.com.hk | 1 | F | 不处理，浏览器可访问 |
| wine-searcher.com | 1 | D | 不处理，浏览器可访问 |

## 五、慢站清单（>10秒）
| url | 耗时 | 分类 |
|---|---|---|
| https://www.twomoreglasses.com/zh-hant/products/charles-heidsieck-brut-reserve-n | 13.1s | A |
| https://majorcellar.com/product/default/lastest?category=5&page=62&per-page=12&s | 10.6s | A |
| https://www.am730.com.hk/article/1038831 | 10.2s | F |

## 六、聚合搜索页可达性
- **price.com.hk**：12 条，命中 0，未命中 12
  - 典型：https://www.price.com.hk/ → D
  - 典型：https://www.price.com.hk/product.php?p=240071 → D
  - 典型：https://www.price.com.hk/product.php?p=336579 → D
- **wine-searcher.com**：1 条，命中 0，未命中 1
  - 典型：https://www.wine-searcher.com/find/Louis+Roederer+Collection+242 → D

## 七、建议的后续动作（按优先级）
1. **P0 购买渠道**：404/超时/需VPN 的链接换源或删除，优先处理。
2. **P2 非购买渠道**：baidu/jd/taobao 来源引用若 403，改为商品页直链或删掉引用。
3. **D 类反爬**：不处理，浏览器可访问。
4. **E 类为 0**：当前网络可直连，但不代表所有用户；有反馈再单独排查。
5. **慢站**：换源或标注「加载较慢」。

## 八、本轮未覆盖
- 只验证 HTTP 可达性，不验证 JS 渲染后内容。
- 只验证首屏，不验证商品详情页的子页。
- 反爬站只确认「站点可达」，不确认「商品页存在」。

## 九、本轮测试的环境局限

- **本轮测试环境**：代理 `127.0.0.1:9958` 可用、当前地区直连香港站基本正常（225 条中仅 1 条需代理）。
- **局限**：某些运营商 / 地区可能不同，E 类为 1 不代表所有用户只需 1 个 VPN；不同地区、不同运营商的访问结果可能有差异。
- **建议**：如用户反馈香港站打不开，单独排查该地区网络，不要以本轮结果推断全局。
