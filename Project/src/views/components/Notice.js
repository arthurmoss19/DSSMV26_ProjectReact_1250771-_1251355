import React, {Component} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {Colors, FontSize, Radius, Spacing} from '../../util/Theme';

export default class Notice extends Component {
  componentDidUpdate(previous) {
    if (this.props.notice && this.props.notice !== previous.notice) {
      clearTimeout(this.timer);
      this.timer = setTimeout(() => this.props.onDismiss(), 3500);
    }
  }

  componentWillUnmount() {
    clearTimeout(this.timer);
  }

  render() {
    if (!this.props.notice) {
      return null;
    }
    return (
      <View style={styles.wrapper} pointerEvents="none">
        <View style={styles.toast}>
          <Text style={styles.text}>{this.props.notice.message}</Text>
        </View>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    padding: Spacing.md,
  },
  toast: {
    backgroundColor: 'rgba(33, 33, 33, 0.94)',
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    maxWidth: '92%',
  },
  text: {
    color: Colors.white,
    fontSize: FontSize.small,
    textAlign: 'center',
  },
});
