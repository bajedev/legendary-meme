import {createStackNavigator} from '@react-navigation/stack'
import {
  createStaticNavigation,
  type StaticParamList,
} from '@react-navigation/native'
import HomeScreen from './screens/Home'

const RootStack = createStackNavigator({
  screens: {
    Home: HomeScreen,
  },
})

type RootStackParamList = StaticParamList<typeof RootStack>

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {
    }
  }
}

const Navigation = createStaticNavigation(RootStack)

export default Navigation