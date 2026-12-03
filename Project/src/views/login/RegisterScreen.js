import React, {Component} from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import AppHeader from '../components/AppHeader';
import AppButton from '../components/AppButton';
import AppTextInput from '../components/AppTextInput';
import UserController from '../../controllers/UserController';
import SessionManager from '../../util/SessionManager';
import Strings from '../../util/Strings';
import {Colors, Spacing} from '../../util/Theme';
import {goBack, loginSuccess, showNotice} from '../../flux/Actions';

export default class RegisterScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      name: '',
      email: '',
      password: '',
      confirmation: '',
      loading: false,
    };
    this.userController = new UserController();
  }

  doRegister = () => {
    const {dispatch} = this.props;
    const {name, email, password, confirmation} = this.state;

    if (password !== confirmation) {
      dispatch(showNotice(Strings.registerPasswordMismatch));
      return;
    }

    this.setState({loading: true});
    this.userController.register(name, email, password, {
      onSuccess: async user => {
        await SessionManager.save(user);
        dispatch(loginSuccess(user));
      },
      onError: message => {
        this.setState({loading: false});
        dispatch(showNotice(message));
      },
    });
  };

  render() {
    const {dispatch} = this.props;
    const {name, email, password, confirmation, loading} = this.state;

    return (
      <SafeAreaView style={styles.safe} edges={['bottom']}>
        <AppHeader
          title={Strings.registerTitle}
          onBack={() => dispatch(goBack())}
        />
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <ScrollView
            contentContainerStyle={styles.scroll}
            keyboardShouldPersistTaps="handled">
            <AppTextInput
              label={Strings.registerHintName}
              value={name}
              onChangeText={value => this.setState({name: value})}
              autoCapitalize="words"
              editable={!loading}
            />
            <AppTextInput
              label={Strings.registerHintEmail}
              value={email}
              onChangeText={value => this.setState({email: value})}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              editable={!loading}
            />
            <AppTextInput
              label={Strings.registerHintPassword}
              value={password}
              onChangeText={value => this.setState({password: value})}
              secureTextEntry
              editable={!loading}
            />
            <AppTextInput
              label={Strings.registerHintPasswordConfirm}
              value={confirmation}
              onChangeText={value => this.setState({confirmation: value})}
              secureTextEntry
              editable={!loading}
              onSubmitEditing={this.doRegister}
            />

            <AppButton
              title={Strings.registerActionSave}
              onPress={this.doRegister}
              loading={loading}
            />
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  }
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  flex: {
    flex: 1,
  },
  scroll: {
    padding: Spacing.lg,
  },
});
