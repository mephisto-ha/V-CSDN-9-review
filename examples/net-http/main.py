"""示例应用。运行 python main.py，再打开 http://127.0.0.1:8080/ ，或者用 curl -v 看完整报文。"""
from minihttp import App, Request, Response
 
app = App()
notes: dict[int, str] = {}
 
 
@app.route("GET", "/")
def index(req: Request):
    return Response("<h1>minihttp</h1><p>试试 POST /notes</p>", type="text/html; charset=utf-8")
 
 
@app.route("GET", "/notes")
def listing(req: Request):
    word = req.query.get("q", "")
    return [{"id": i, "text": t} for i, t in notes.items() if word in t]
 
 
@app.route("POST", "/notes")
def create(req: Request):
    text = str(req.json().get("text", "")).strip()
    if not text:
        return Response({"error": "text 不能为空"}, 400)
    nid = max(notes, default=0) + 1
    notes[nid] = text
    return Response({"id": nid, "text": text}, 201)
 
 
@app.route("GET", "/notes/{nid}")
def detail(req: Request, nid: str):
    note = notes.get(int(nid)) if nid.isdigit() else None
    return {"id": int(nid), "text": note} if note else Response({"error": "没有这条笔记"}, 404)
 
 
if __name__ == "__main__":
    server = app.listen(port=8080)
    print("http://127.0.0.1:8080/")
    app.run(server)
