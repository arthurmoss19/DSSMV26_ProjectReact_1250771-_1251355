import React, {Component} from 'react';
import {Provider} from './AppContext';
import reducer, {initialState} from './Reducer';
import {bootFinished} from './Actions';
import SessionManager from '../util/SessionManager';

class AppProvider extends Component {
  constructor(props) {
    super(props);
    this.state = initialState;
  }
  componentDidMount() {
    this.restoreSession();
  }

  restoreSession = async () => {
    let session = null;
    try {
      session = await SessionManager.restore();
    } catch (error) {
      session = null;
    }
    this.dispatch(bootFinished(session));
  };

  dispatch = (action) => {
    this.setState((state) => reducer(state, action));
  };

  render() {
    return (
      <Provider value={{state: this.state, dispatch: this.dispatch}}>
        {this.props.children}
      </Provider>
    );
  }
}

export default AppProvider;