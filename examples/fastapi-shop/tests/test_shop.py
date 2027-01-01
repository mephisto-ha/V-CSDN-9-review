"""测的是用户能观察到的行为，不关心内部怎么实现。"""
KEY = "request-0001"
 
 
def order(client, headers, *lines, key=KEY):
    items = [{"product_id": p, "quantity": q} for p, q in lines]
    return client.post("/orders", json={"request_key": key, "items": items}, headers=headers)
 
 
def stock(client, pid):
    return next(p["stock"] for p in client.get("/products").json() if p["id"] == pid)
 
 
def test_order_takes_stock_and_keeps_price(client, login):
    h = login("a@example.com")
    r = order(client, h, (1, 2))
    assert r.status_code == 201
    assert r.json()["items"] == [{"product_id": 1, "quantity": 2, "price_cents": 1500}]
    assert stock(client, 1) == 1
 
 
def test_same_request_twice_is_one_order(client, login):
    h = login("a@example.com")
    assert order(client, h, (1, 1)).json()["id"] == order(client, h, (1, 1)).json()["id"]
    assert stock(client, 1) == 2
 
 
def test_failed_order_gives_stock_back(client, login):
    """第一件够，第二件不够：第一件扣掉的库存也必须还回来。"""
    h = login("a@example.com")
    r = order(client, h, (1, 1), (2, 5))
    assert r.status_code == 409 and "钢笔" in r.json()["error"]
    assert stock(client, 1) == 3
 
 
def test_duplicate_lines_cannot_oversell(client, login):
    assert order(client, login("a@example.com"), (2, 1), (2, 1)).status_code == 409
 
 
def test_cannot_see_others_order(client, login):
    oid = order(client, login("a@example.com"), (1, 1)).json()["id"]
    assert client.get(f"/orders/{oid}", headers=login("b@example.com")).status_code == 404
 
 
def test_login_errors_look_the_same(client, login):
    login("a@example.com")
    bad = {"password": "wrong password here"}
    r1 = client.post("/auth/login", json={"email": "a@example.com", **bad})
    r2 = client.post("/auth/login", json={"email": "nobody@example.com", **bad})
    assert (r1.status_code, r1.json()) == (r2.status_code, r2.json()) == (401, {"error": "邮箱或密码不对"})
 
 
def test_permissions(client, login):
    p = {"name": "橡皮", "price_cents": 200, "stock": 9}
    assert client.post("/products", json=p).status_code == 401
    assert client.post("/products", json=p, headers=login("a@example.com")).status_code == 403
    assert client.post("/products", json=p, headers=login("root@example.com", admin=True)).status_code == 201
    assert client.get("/orders", headers={"Authorization": "Bearer junk"}).status_code == 401
 
 
def test_paging_has_no_gap(client):
    first = client.get("/products?limit=1").json()
    rest = client.get(f"/products?after={first[-1]['id']}").json()
    assert [p["id"] for p in first + rest] == [1, 2]
