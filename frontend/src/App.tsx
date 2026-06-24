import React, { useEffect } from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './app/store';
import { RootNavigator } from './navigation/RootNavigator';
import { LoadingState } from './components/LoadingState';

export function App() {
  useEffect(() => {
    initializeWalkMe();
  }, []);

  const initializeWalkMe = () => {
    // WalkMe Mobile SDK Initialization
    // The WalkMe SDK will be initialized through native Android code in the MainActivity
    // This is where custom JavaScript events can be tracked
    // Example: trackScreenView('Dashboard', { role: 'employee' })
    console.log('[WalkMe] SDK Initialization prepared - Native code will initialize on app startup');
  };

  return (
    <Provider store={store}>
      <PersistGate loading={<LoadingState />} persistor={persistor}>
        <RootNavigator />
      </PersistGate>
    </Provider>
  );
}

export default App;
