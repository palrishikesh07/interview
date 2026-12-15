from pydantic import BaseModel, Field
from typing import Optional
class QueryParams(BaseModel):
    name:str
    age:Optional[int] = None

