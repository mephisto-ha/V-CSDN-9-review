# litemall 订单状态与退款实现

退款已经发出，后面一步失败了会怎样？

[打开课程](https://mephisto-ha.github.io/V-CSDN-9-review/#l-eng.18)

## 查阅顺序

- **请求退款**　退款处理 · L128 — <code>wxPayRefundResult = wxPayService.refund(wxPayRefundRequest);</code>
- **改状态**　退款处理 · L151 — <code>if (orderService.updateWithOptimisticLocker(order) == 0) {</code>
- **恢复库存**　退款处理 · L160 — <code>if (productService.addStock(productId, number) == 0) {</code>
- **现有测试**　库存测试 · L27 — <code>public void testAddStock() {</code>

## 课内文件和对照材料

同一课可能引用不同项目。每项来源独立，不能据此推断它们属于同一套实现。

- 文档与实现 · [linlinjava/litemall](https://github.com/linlinjava/litemall/tree/a1ef964a718b7277925b19ea26afe78ea3a1d325) a1ef964a71 · MIT
- 订单状态 · [doc/database.md](https://github.com/linlinjava/litemall/blob/a1ef964a718b7277925b19ea26afe78ea3a1d325/doc/database.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/610635e521.json) · [linlinjava/litemall](https://github.com/linlinjava/litemall/tree/a1ef964a718b7277925b19ea26afe78ea3a1d325) a1ef964a71 · MIT
- 小程序申请 · [litemall-wx/pages/ucenter/orderDetail/orderDetail.js](https://github.com/linlinjava/litemall/blob/a1ef964a718b7277925b19ea26afe78ea3a1d325/litemall-wx/pages/ucenter/orderDetail/orderDetail.js#L116) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/57fed62ba7.json) · [linlinjava/litemall](https://github.com/linlinjava/litemall/tree/a1ef964a718b7277925b19ea26afe78ea3a1d325) a1ef964a71 · MIT
- 申请处理 · [litemall-wx-api/src/main/java/org/linlinjava/litemall/wx/service/WxOrderService.java](https://github.com/linlinjava/litemall/blob/a1ef964a718b7277925b19ea26afe78ea3a1d325/litemall-wx-api/src/main/java/org/linlinjava/litemall/wx/service/WxOrderService.java#L835) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/e3d10955b1.json) · [linlinjava/litemall](https://github.com/linlinjava/litemall/tree/a1ef964a718b7277925b19ea26afe78ea3a1d325) a1ef964a71 · MIT
- 后台表单 · [litemall-admin/src/views/mall/order.vue](https://github.com/linlinjava/litemall/blob/a1ef964a718b7277925b19ea26afe78ea3a1d325/litemall-admin/src/views/mall/order.vue#L524) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/d0fdc304e2.json) · [linlinjava/litemall](https://github.com/linlinjava/litemall/tree/a1ef964a718b7277925b19ea26afe78ea3a1d325) a1ef964a71 · MIT
- 退款处理 · [litemall-admin-api/src/main/java/org/linlinjava/litemall/admin/service/AdminOrderService.java](https://github.com/linlinjava/litemall/blob/a1ef964a718b7277925b19ea26afe78ea3a1d325/litemall-admin-api/src/main/java/org/linlinjava/litemall/admin/service/AdminOrderService.java#L93) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/7047a99cf3.json) · [linlinjava/litemall](https://github.com/linlinjava/litemall/tree/a1ef964a718b7277925b19ea26afe78ea3a1d325) a1ef964a71 · MIT
- 状态定义 · [litemall-db/src/main/java/org/linlinjava/litemall/db/util/OrderUtil.java](https://github.com/linlinjava/litemall/blob/a1ef964a718b7277925b19ea26afe78ea3a1d325/litemall-db/src/main/java/org/linlinjava/litemall/db/util/OrderUtil.java#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/55cf83ad42.json) · [linlinjava/litemall](https://github.com/linlinjava/litemall/tree/a1ef964a718b7277925b19ea26afe78ea3a1d325) a1ef964a71 · MIT
- 微信支付 · 参数 · [docs/refunddomestic/CreateRequest.md](https://github.com/wechatpay-apiv3/wechatpay-go/blob/6dbd7ce2ec5967ac2de5fa053479b411967b9c29/docs/refunddomestic/CreateRequest.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/6e21674560.json) · [wechatpay-apiv3/wechatpay-go](https://github.com/wechatpay-apiv3/wechatpay-go/tree/6dbd7ce2ec5967ac2de5fa053479b411967b9c29) 6dbd7ce2ec · Apache-2.0
- 微信支付 · SDK · [services/refunddomestic/api_refunds.go](https://github.com/wechatpay-apiv3/wechatpay-go/blob/6dbd7ce2ec5967ac2de5fa053479b411967b9c29/services/refunddomestic/api_refunds.go#L55) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/8588d67c3d.json) · [wechatpay-apiv3/wechatpay-go](https://github.com/wechatpay-apiv3/wechatpay-go/tree/6dbd7ce2ec5967ac2de5fa053479b411967b9c29) 6dbd7ce2ec · Apache-2.0
- SDK 示例 · [services/refunddomestic/api_refunds_example_test.go](https://github.com/wechatpay-apiv3/wechatpay-go/blob/6dbd7ce2ec5967ac2de5fa053479b411967b9c29/services/refunddomestic/api_refunds_example_test.go#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/1b4e1e0302.json) · [wechatpay-apiv3/wechatpay-go](https://github.com/wechatpay-apiv3/wechatpay-go/tree/6dbd7ce2ec5967ac2de5fa053479b411967b9c29) 6dbd7ce2ec · Apache-2.0
- 库存 SQL · [litemall-db/src/main/resources/org/linlinjava/litemall/db/dao/GoodsProductMapper.xml](https://github.com/linlinjava/litemall/blob/a1ef964a718b7277925b19ea26afe78ea3a1d325/litemall-db/src/main/resources/org/linlinjava/litemall/db/dao/GoodsProductMapper.xml#L4) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/d32f37a0b5.json) · [linlinjava/litemall](https://github.com/linlinjava/litemall/tree/a1ef964a718b7277925b19ea26afe78ea3a1d325) a1ef964a71 · MIT
- 库存测试 · [litemall-db/src/test/java/org/linlinjava/litemall/db/StockTest.java](https://github.com/linlinjava/litemall/blob/a1ef964a718b7277925b19ea26afe78ea3a1d325/litemall-db/src/test/java/org/linlinjava/litemall/db/StockTest.java#L27) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN-9-review/web/data/p/a6b611373c.json) · [linlinjava/litemall](https://github.com/linlinjava/litemall/tree/a1ef964a718b7277925b19ea26afe78ea3a1d325) a1ef964a71 · MIT
