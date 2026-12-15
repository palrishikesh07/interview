from fastapi import FastAPI, Depends

from typing import Annotated
from typesUser import QueryParams

from app.routing import todo

from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse

# from dotenv import load_dotenv
# import os
# load_dotenv()

from app.config.app_config import getAppConfig



app = FastAPI()



# Include all routes

app.include_router(todo.router)


@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request,exc):
    errors = {}
    for error in exc.errors():
        print(f"the error is:{error}")
        errors[error["loc"][-1]] = error["msg"]
        
    return JSONResponse({
        "message":"Validation error",
        "errors":errors
        },status_code=422
    )



@app.get("/")
def root():
    config = getAppConfig()
    return {
        "message":"Hello",
        # "app_name":os.getenv("APP_NAME"),
        "app_name":config.app_name,
        "app_env":config.app_env,
        "app_db":config.database_url
    }

# @app.get("/user")
# def user_detail(request:Request):
#     params = request.query_params
#     return {"message":"Hello", "data":params}


@app.get("/user")
def user_detail(params:Annotated[QueryParams,Depends()]):
    return {"message":"Hello", "data":params}


# @app.get("/{id}")
# def root(id:int):
#     return {"message":f"Hello FastAPI id: {id}"}


# @app.post("/todo")
# def create_todo(item:dict):
#     return {"message":"Todo created","data":item}