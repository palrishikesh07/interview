from fastapi import APIRouter, Depends

from app.models.todo import CreateTodo


from typing import Annotated
from sqlalchemy.orm import Session
from app.database.db import get_db

from app.database.schema.todo_schema import TodoSchema

from sqlalchemy import select



router = APIRouter(prefix="/todo")

@router.get("/")
def index(db:Annotated[Session, Depends(get_db)]):
    
    stmt = select(TodoSchema.id,TodoSchema.content,TodoSchema.is_completed)

    todos = db.execute(stmt).mappings().all()
    print(todos)
        
    todo = db.query(TodoSchema).all()
    return {"message":"List of todo","data":todo}


@router.get("/{id}")
def show(id:int,db:Annotated[Session,Depends(get_db)]):
    todo = db.query(TodoSchema).filter(TodoSchema.id == id).first()
    return {"message":"Get a Todo item","data":todo}

@router.post("/")
def store(item:CreateTodo,db: Annotated[Session,Depends(get_db)]):
    todo  = TodoSchema(content = item.content, is_completed=item.is_completed)
    
    db.add(todo)
    db.commit()
    db.refresh(todo)
    
    return {"message":"Created a new todo","data":todo}

@router.delete("/{id}")
def delete(id:int,db:Annotated[Session,Depends(get_db)]):
      todo = db.query(TodoSchema).filter(TodoSchema.id == id).first()
      if not todo:
          return {"message":"Todo item not found"}
      
      db.delete(todo)
      db.commit()
      return {"message":"Todo item delted successfully"}
  
  
  