import React, {Component} from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {Colors, FontSize, Radius, Spacing} from '../../util/Theme';

export default class AppButton extends Component {
  render() {
    const {
      title,
      onPress,
      variant = 'primary',
      disabled,
      loading,
      icon,
      style,
    } = this.props;
    const palette = AppButton.palette(variant);

    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled || loading}
        activeOpacity={0.8}
        accessibilityRole="button"
        style={[
          styles.base,
          {backgroundColor: palette.background, borderColor: palette.border},
          (disabled || loading) && styles.disabled,
          style,
        ]}>
        {loading ? (
          <ActivityIndicator color={palette.text} />
        ) : (
          <View style={styles.content}>
            {icon ? (
              <Text style={[styles.icon, {color: palette.text}]}>{icon}</Text>
            ) : null}
            <Text style={[styles.title, {color: palette.text}]}>{title}</Text>
          </View>
        )}
      </TouchableOpacity>
    );
  }

  static palette(variant) {
    switch (variant) {
      case 'secondary':
        return {
          background: Colors.primarySoft,
          border: Colors.primarySoft,
          text: Colors.primary,
        };
      case 'ghost':
        return {
          background: 'transparent',
          border: 'transparent',
          text: Colors.primary,
        };
      case 'danger':
        return {
          background: '#FDECEA',
          border: '#FDECEA',
          text: Colors.error,
        };
      default:
        return {
          background: Colors.primary,
          border: Colors.primary,
          text: Colors.white,
        };
    }
  }
}

const styles = StyleSheet.create({
  base: {
    minHeight: 48,
    borderRadius: Radius.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.md,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontSize: FontSize.body,
    fontWeight: '600',
  },
  icon: {
    fontSize: FontSize.body,
    marginRight: Spacing.sm,
  },
  disabled: {
    opacity: 0.5,
  },
});
