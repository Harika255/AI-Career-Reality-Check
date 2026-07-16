import React, { createContext, useState, useEffect, useContext } from 'react';

const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('mint');

  useEffect(() => {
    // Always apply mint theme
    document.body.className = '';
  }, []);

  const toggleTheme = () => {
    // Mint theme is the only theme, toggle is disabled
    console.log('Mint theme is the only available theme');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

