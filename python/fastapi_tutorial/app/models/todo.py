from pydantic import BaseModel, Field
from typing import Optional

class CreateTodo(BaseModel):
    content:str = Field(..., min_length=5, max_length=250)
    is_completed:bool = False
    