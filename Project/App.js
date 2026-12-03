import React, {Component} from 'react';
import {StatusBar} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import Geolocation from '@react-native-community/geolocation';
import AppProvider from './src/flux/AppProvider';
import Router from './src/navigation/Router';
import {Colors} from './src/util/Theme';

class App extends Component {
  componentDidMount() {
    Geolocation.setRNConfiguration({
      skipPermissionRequests: false,
      authorizationLevel: 'whenInUse',
      locationProvider: 'auto',
    });
  }

  render() {
    return (
      <SafeAreaProvider>
        <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />
        <AppProvider>
          <Router />
        </AppProvider>
      </SafeAreaProvider>
    );
  }
}

export default App;
