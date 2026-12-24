

from shipwire.common import *


def test_cart_json_import_export():
    cart_a = CartItems()
    quant_1 = 23
    quant_2 = 34
    cart_a.add_item("widget_1", quant_1)
    cart_a.add_item("widget_2", quant_2)
    blob = cart_a.to_json()
    assert type(blob) is str
    assert len(blob) > 0
    cart_b = CartItems()
    assert len(cart_b.sku_list) == 0
    cart_b.from_json(blob)
    assert cart_b.sku_list.count("widget_1") == quant_1
    assert cart_b.sku_list.count("widget_2") == quant_2
    assert len(cart_b.sku_list) == quant_1 + quant_2


def test_split_cart_json_import_export():
    split_a = SplitCart()
    cart_a = CartItems()
    quant_1 = 23
    quant_2 = 34
    cart_a.add_item("widget_1", quant_1)
    cart_a.add_item("widget_2", quant_2)
    cart_b = CartItems()
    quant_3 = 67
    cart_b.add_item("widget_3", quant_3)
    split_a.add_cart("CHI", cart_a)
    split_a.add_cart("LAX", cart_b)
    blob = split_a.to_json()
    assert type(blob) is str
    assert len(blob) > 0
    
    split_b = SplitCart()
    split_b.from_json(blob)
    assert split_b.order_split.keys().count("CHI")
    assert split_b.order_split.keys().count("LAX")

    assert split_b.order_split["CHI"].sku_list.count("widget_1") == quant_1
    assert split_b.order_split["CHI"].sku_list.count("widget_2") == quant_2
    assert split_b.order_split["CHI"].sku_list.count("widget_3") == 0

    assert split_b.order_split["LAX"].sku_list.count("widget_1") == 0
    assert split_b.order_split["LAX"].sku_list.count("widget_2") == 0
    assert split_b.order_split["LAX"].sku_list.count("widget_3") == quant_3

    assert len(split_b.order_split["CHI"].sku_list) == quant_1 + quant_2
    assert len(split_b.order_split["LAX"].sku_list) == quant_3
