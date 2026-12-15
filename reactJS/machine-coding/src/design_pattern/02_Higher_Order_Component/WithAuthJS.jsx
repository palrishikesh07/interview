
import React from 'react'

function WithAuthJS(WrappedComponent){
    return function ProtectedComponent(props){
        const isAuthenticated = true

        if(!isAuthenticated){
            return <h2>Please login Here</h2>
        }

        return <WrappedComponent {...props}/>
    }
}

export default WithAuthJS