import {Component} from 'react'
export class ErrorBoundary extends Component{state={error:null}
 static getDerivedStateFromError(error){return {error}}
 render(){return this.state.error?<div role="alert" className="panel"><h2>This view could not be drawn.</h2><button onClick={()=>location.reload()}>Reload</button></div>:this.props.children}}
