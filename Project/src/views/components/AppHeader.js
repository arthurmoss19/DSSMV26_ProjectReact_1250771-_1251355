import React, {Component} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Colors, FontSize, Spacing} from '../../util/Theme';
import Strings from '../../util/Strings';

export default class AppHeader extends Component {
  render() {
    const {title, subtitle, onBack, right} = this.props;
    return (
      <SafeAreaView edges={['top']} style={styles.safe}>
        <View style={styles.bar}>
          {onBack ? (
            <TouchableOpacity
              onPress={onBack}
              style={styles.side}
              accessibilityRole="button"
              accessibilityLabel={Strings.actionBack}>
              <Text style={styles.back}>‹</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.side} />
          )}

          <View style={styles.titleBlock}>
            <Text numberOfLines={1} style={styles.title}>
              {title}
            </Text>
            {subtitle ? (
              <Text numberOfLines={1} style={styles.subtitle}>
                {subtitle}
              </Text>
            ) : null}
          </View>

          <View style={[styles.side, styles.right]}>{right}</View>
        </View>
      </SafeAreaView>
    );
  }
}

const styles = StyleSheet.create({
  safe: {
    backgroundColor: Colors.primary,
  },
  bar: {
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    backgroundColor: Colors.primary,
  },
  side: {
    width: 56,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  right: {
    alignItems: 'flex-end',
  },
  titleBlock: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    color: Colors.white,
    fontSize: FontSize.title,
    fontWeight: '600',
  },
  subtitle: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: FontSize.caption,
  },
  back: {
    color: Colors.white,
    fontSize: 34,
    lineHeight: 36,
    marginTop: -4,
  },
});
