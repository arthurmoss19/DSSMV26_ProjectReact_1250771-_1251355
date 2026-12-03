import React, {Component} from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import AppButton from '../components/AppButton';
import AppTextInput from '../components/AppTextInput';
import UserController from '../../controllers/UserController';
import SessionManager from '../../util/SessionManager';
import Config, {isKeyMissing} from '../../config/Config';
import Strings from '../../util/Strings';
import {Colors, FontSize, Spacing} from '../../util/Theme';
import Routes from '../../navigation/Routes';
import {loginSuccess, navigate, showNotice} from '../../flux/Actions';

export default class LoginScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      email: '',
      password: '',
      loading: false,
    };
    this.userController = new UserController();
  }

  componentDidMount() {
    if (this.props.state.session.userId) {
      this.props.dispatch(navigate(Routes.TRIP_LIST));
    }
  }

  doLogin = () => {
    const {dispatch} = this.props;
    if (isKeyMissing(Config.RESTDB_KEY)) {
      dispatch(showNotice(Strings.restDbKeyMissing));
      return;
    }

    this.setState({loading: true});
    this.userController.login(this.state.email, this.state.password, {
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
    const {email, password, loading} = this.state;

    return (
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <ScrollView
            contentContainerStyle={styles.scroll}
            keyboardShouldPersistTaps="handled">
            <View style={styles.logoBox}>
              <Text style={styles.logo}>🧭</Text>
            </View>

            <Text style={styles.appName}>{Strings.appName}</Text>
            <Text style={styles.welcome}>{Strings.loginWelcome}</Text>

            <AppTextInput
              label={Strings.loginHintEmail}
              value={email}
              onChangeText={value => this.setState({email: value})}
              placeholder="nome@exemplo.pt"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              editable={!loading}
            />

            <AppTextInput
              label={Strings.loginHintPassword}
              value={password}
              onChangeText={value => this.setState({password: value})}
              placeholder="••••••"
              secureTextEntry
              editable={!loading}
              onSubmitEditing={this.doLogin}
            />

            <AppButton
              title={Strings.loginActionEnter}
              onPress={this.doLogin}
              loading={loading}
              style={styles.primary}
            />

            <AppButton
              title={Strings.loginActionRegister}
              variant="ghost"
              onPress={() => dispatch(navigate(Routes.REGISTER))}
              disabled={loading}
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
    paddingTop: Spacing.xl,
  },
  logoBox: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: Colors.primarySoft,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    fontSize: 48,
  },
  appName: {
    marginTop: Spacing.md,
    textAlign: 'center',
    color: Colors.primary,
    fontSize: FontSize.heading,
    fontWeight: '700',
  },
  welcome: {
    marginTop: Spacing.lg,
    marginBottom: Spacing.md,
    color: Colors.text,
    fontSize: FontSize.body,
  },
  primary: {
    marginTop: Spacing.sm,
    marginBottom: Spacing.sm,
  },
});
