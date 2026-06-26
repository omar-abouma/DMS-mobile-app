import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from './BottomTabBar.style';

const BottomTabBar = ({ state, navigation }) => {
  const tabs = [
    { name: 'Home', icon: 'home', label: 'Nyumbani', routeKey: 'Home' },
    { name: 'Declare', icon: 'file-document', label: 'Tangaza', routeKey: 'Declare' },
    { name: 'Pay', icon: 'cash', label: 'Lipa', routeKey: 'Pay' },
    { name: 'Profile', icon: 'account', label: 'Wasifu', routeKey: 'Profile' },
  ];

  const getIconColor = (isFocused) => {
    // Active icon = Secondary color (Gold/Yellow), Inactive icon = White
    return isFocused ? '#E8B30F' : '#FFFFFF';
  };

  const getLabelColor = (isFocused) => {
    // Active label = Secondary color (Gold/Yellow), Inactive label = White with opacity
    return isFocused ? styles.labelActive : styles.labelInactive;
  };

  return (
    <View style={styles.container}>
      {tabs.map((tab, index) => {
        const isFocused = state.index === index;
        
        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: state.routes[index].key,
            canPreventDefault: true,
          });
          
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(state.routes[index].name);
          }
        };

        return (
          <TouchableOpacity
            key={tab.name}
            onPress={onPress}
            style={styles.tab}
            activeOpacity={0.7}
          >
            <Icon
              name={tab.icon}
              size={24}
              color={getIconColor(isFocused)}
            />
            <Text style={[styles.label, getLabelColor(isFocused)]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default BottomTabBar;