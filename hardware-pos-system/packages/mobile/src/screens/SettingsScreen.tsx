import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { List, Divider, Switch } from 'react-native-paper';

export const SettingsScreen = () => {
  const [soundEnabled, setSoundEnabled] = React.useState(true);
  const [printerEnabled, setPrinterEnabled] = React.useState(true);

  return (
    <ScrollView style={styles.container}>
      <List.Section>
        <List.Subheader>General</List.Subheader>
        <List.Item
          title="Sound Effects"
          description="Play sound on scan"
          right={() => (
            <Switch value={soundEnabled} onValueChange={setSoundEnabled} />
          )}
        />
        <Divider />
        <List.Item
          title="Auto Print Receipt"
          description="Automatically print after sale"
          right={() => (
            <Switch value={printerEnabled} onValueChange={setPrinterEnabled} />
          )}
        />
      </List.Section>

      <List.Section>
        <List.Subheader>Account</List.Subheader>
        <List.Item
          title="Profile"
          description="Manage your profile"
          left={props => <List.Icon {...props} icon="account" />}
          onPress={() => {}}
        />
        <Divider />
        <List.Item
          title="Change Password"
          left={props => <List.Icon {...props} icon="lock" />}
          onPress={() => {}}
        />
        <Divider />
        <List.Item
          title="Logout"
          left={props => <List.Icon {...props} icon="logout" />}
          onPress={() => {}}
        />
      </List.Section>

      <List.Section>
        <List.Subheader>About</List.Subheader>
        <List.Item title="Version" description="1.0.0" />
      </List.Section>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
});