import React, {Component} from 'react';
import {StyleSheet, Text, TextInput, View} from 'react-native';
import {Colors, FontSize, Radius, Spacing} from '../../util/Theme';

export default class AppTextInput extends Component {
  render() {
    const {label, error, style, inputStyle, ...rest} = this.props;
    return (
      <View style={[styles.container, style]}>
        {label ? <Text style={styles.label}>{label}</Text> : null}
        <TextInput
          {...rest}
          style={[styles.input, error ? styles.inputError : null, inputStyle]}
          placeholderTextColor={Colors.textLight}
        />
        {error ? <Text style={styles.error}>{error}</Text> : null}
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.md,
  },
  label: {
    fontSize: FontSize.small,
    color: Colors.textLight,
    marginBottom: Spacing.xs,
    fontWeight: '600',
  },
  input: {
    minHeight: 46,
    borderWidth: 1,
    borderColor: Colors.outline,
    borderRadius: Radius.sm,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.sm,
    fontSize: FontSize.body,
    color: Colors.text,
    backgroundColor: Colors.white,
  },
  inputError: {
    borderColor: Colors.error,
  },
  error: {
    color: Colors.error,
    fontSize: FontSize.caption,
    marginTop: Spacing.xs,
  },
});
