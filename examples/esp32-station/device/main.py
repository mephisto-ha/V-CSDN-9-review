# main.py 上电后自动运行
import config
from hal import Hal
from station import Station
 
hal = Hal(config)
station = Station(hal, config)
while True:
    station.tick()
    hal.sleep(20)
