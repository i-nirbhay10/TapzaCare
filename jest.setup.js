/* eslint-env jest */

const mockStorage = new Map();

jest.mock('@react-native-async-storage/async-storage', () => ({
  __esModule: true,
  default: {
    getItem: jest.fn(async key => mockStorage.get(key) ?? null),
    setItem: jest.fn(async (key, value) => {
      mockStorage.set(key, value);
    }),
    removeItem: jest.fn(async key => {
      mockStorage.delete(key);
    }),
    clear: jest.fn(async () => {
      mockStorage.clear();
    }),
  },
}));

jest.mock('react-native-linear-gradient', () => {
  const mockReact = require('react');
  const { View: mockView } = require('react-native');
  const MockLinearGradient = ({ children, ...props }) =>
    mockReact.createElement(mockView, props, children);
  return {
    __esModule: true,
    default: MockLinearGradient,
  };
});

jest.mock('react-native-safe-area-context', () => {
  const mockReact = require('react');
  const { View: mockView } = require('react-native');
  const inset = { top: 0, right: 0, bottom: 0, left: 0 };
  const frame = { x: 0, y: 0, width: 390, height: 844 };
  const SafeAreaInsetsContext = mockReact.createContext(inset);
  const SafeAreaFrameContext = mockReact.createContext(frame);
  return {
    SafeAreaProvider: ({ children }) => children,
    SafeAreaView: ({ children }) =>
      mockReact.createElement(mockView, null, children),
    SafeAreaInsetsContext,
    SafeAreaFrameContext,
    initialWindowMetrics: { insets: inset, frame },
    useSafeAreaInsets: () => inset,
    useSafeAreaFrame: () => frame,
  };
});

jest.mock('react-native-screens', () => {
  const mockReact = require('react');
  const { View: mockView } = require('react-native');
  return {
    enableScreens: jest.fn(),
    screensEnabled: jest.fn(() => true),
    compatibilityFlags: {
      usesNewAndroidHeaderHeightImplementation: true,
    },
    Screen: ({ children }) => mockReact.createElement(mockView, null, children),
    ScreenContainer: ({ children }) =>
      mockReact.createElement(mockView, null, children),
    NativeScreen: ({ children }) =>
      mockReact.createElement(mockView, null, children),
    NativeScreenContainer: ({ children }) =>
      mockReact.createElement(mockView, null, children),
    ScreenStack: ({ children }) =>
      mockReact.createElement(mockView, null, children),
    ScreenStackItem: ({ children }) =>
      mockReact.createElement(mockView, null, children),
    ScreenStackHeaderConfig: () => null,
    SearchBar: () => null,
  };
});
