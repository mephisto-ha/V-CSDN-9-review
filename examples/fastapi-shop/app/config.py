"""配置只在这里读取。其他文件不允许直接碰环境变量，这样一眼就能看出程序依赖哪些设置。"""
from functools import lru_cache
 
from pydantic import Field, SecretStr
from pydantic_settings import BaseSettings, SettingsConfigDict
 
 
class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_prefix="SHOP_")
 
    database_url: str = "sqlite:///shop.db"
    secret: SecretStr = Field(min_length=32)      # 没有默认值：忘了设置就启动失败，好过带着弱密钥上线
    token_minutes: int = 60
 
 
@lru_cache
def settings() -> Settings:
    return Settings()
