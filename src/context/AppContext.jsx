import React, { createContext } from 'react';
import App from '../App';

export const AppContext = createContext();
const AppContextProvider = (props) => {
  const [users, setUsers] = React.useState(true); // Mocked user state
  const [showLogout, setShowLogout] = React.useState(false); // State for
  return (
    <AppContext.Provider value={{ users, setUsers }}>
      {props.children}
    </AppContext.Provider>
  );
};
export default AppContextProvider;
