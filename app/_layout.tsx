import { Icon, Label, NativeTabs } from 'expo-router/unstable-native-tabs';

export default function TabLayout() {
	return (
		<NativeTabs backgroundColor="black" blurEffect="systemMaterialDark">
			<NativeTabs.Trigger name="index" hidden={false}>
				<Label>Home</Label>
				<Icon sf="house.fill" drawable="custom_android_drawable"/>
			</NativeTabs.Trigger>
			<NativeTabs.Trigger name="settings">
				<Icon sf="gear" drawable="custom_settings_drawable"/>
				<Label>Settings</Label>
			</NativeTabs.Trigger>
		</NativeTabs>
	);
}
