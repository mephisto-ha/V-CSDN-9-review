# 复制成 config.py 再填写。config.py 不要提交到公开仓库
DEVICE = "station-01"
WIFI_SSID = ""
WIFI_KEY = ""
URL = "https://example.com/api/readings"
TOKEN = ""                 # 每台设备用不同的令牌，丢了一台只作废一台
SENSOR_PIN, LED_PIN = 4, 2 # 不同开发板引脚不同，以你那块板的说明为准
READ_MS, SEND_MS = 2000, 30000
HIGH, LOW, HOLD_MS = 30.0, 28.0, 10000
