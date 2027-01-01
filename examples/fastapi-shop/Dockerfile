# 第一阶段装依赖，第二阶段只带运行需要的东西
FROM python:3.13-slim AS build
WORKDIR /app
RUN python -m venv /venv
COPY requirements.txt .
RUN /venv/bin/pip install --no-cache-dir -r requirements.txt
 
FROM python:3.13-slim
WORKDIR /app
COPY --from=build /venv /venv
COPY app ./app
RUN useradd --system --no-create-home web
USER web
ENV PATH=/venv/bin:$PATH PYTHONUNBUFFERED=1
HEALTHCHECK CMD ["python", "-c", "import urllib.request as u; u.urlopen('http://127.0.0.1:8000/health', timeout=3)"]
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
