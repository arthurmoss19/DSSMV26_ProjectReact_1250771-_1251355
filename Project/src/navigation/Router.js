import React, {Component} from 'react';
import {
  ActivityIndicator,
  BackHandler,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {Consumer} from '../flux/AppContext';
import {clearNotice, goBack} from '../flux/Actions';
import Notice from '../views/components/Notice';
import LoginScreen from '../views/login/LoginScreen';
import RegisterScreen from '../views/login/RegisterScreen';
import TripListScreen from '../views/trips/TripListScreen';
import TripFormScreen from '../views/trips/TripFormScreen';
import TripDetailScreen from '../views/trips/TripDetailScreen';
