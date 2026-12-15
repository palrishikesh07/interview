import React from 'react'

function WithAuth<P extends Object>(WrappedComponent: React.ComponentType<P>){

    return function ProctedComponent(props:P){
        const isAuthenticated = false

        if(!isAuthenticated){
            return <h2>Please login First</h2>
        }

        return <WrappedComponent {...props}/>
    }
}

export default WithAuth