import { Text, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Items from './src/screen/Items';
import StackNavigation from './src/navigation/StackNavigation';

function App() {
  return (
    <View style={{ flex: 1 }}>
      <StackNavigation />
    </View>
  );
}

export default App;
