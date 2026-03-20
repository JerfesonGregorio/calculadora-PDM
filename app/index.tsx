import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView } from 'react-native';

export default function App() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);

  const formatResult = (value) => {
    return String(parseFloat(value.toFixed(8))).replace('.', ',');
  };

  const performCalculation = (prev, current, operator) => {
    switch (operator) {
      case '+': return prev + current;
      case '-': return prev - current;
      case 'X': return prev * current;
      case '/': return current === 0 ? 0 : prev / current;
      case 'x^y': return Math.pow(prev, current);
      default: return current;
    }
  };

  const handleInput = (value) => {
    if (waitingForNewValue) {
      setDisplay(value === ',' ? '0,' : value);
      setWaitingForNewValue(false);
      return;
    }

    if (value === ',') {
      if (!display.includes(',')) {
        setDisplay(display + ',');
      }
    } else {
      setDisplay(display === '0' ? value : display + value);
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperator(null);
    setWaitingForNewValue(false);
  };

  const handleBackspace = () => {
    if (waitingForNewValue) return;

    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
    }
  };

  const handleOperator = (op) => {
    const current = parseFloat(display.replace(',', '.'));

    if (previousValue === null) {
      setPreviousValue(current);
    } else if (operator && !waitingForNewValue) {
      const result = performCalculation(previousValue, current, operator);
      setPreviousValue(result);
      setDisplay(formatResult(result));
    }

    setOperator(op);
    setWaitingForNewValue(true);
  };

  const calculate = () => {
    if (!operator || previousValue === null) return;

    const current = parseFloat(display.replace(',', '.'));
    const result = performCalculation(previousValue, current, operator);

    setDisplay(formatResult(result));
    setPreviousValue(null);
    setOperator(null);
    setWaitingForNewValue(true);
  };

  const buttons = [
    ['C', 'x^y', '<', '/'],
    ['7', '8', '9', 'X'],
    ['4', '5', '6', '-'],
    ['1', '2', '3', '+'],
    ['=', '0', ',', '=']
  ];

  const renderButton = (label, index) => {
    return (
      <TouchableOpacity
        key={index}
        style={styles.button}
        onPress={() => {
          if (label === 'C') handleClear();
          else if (label === '<') handleBackspace();
          else if (['+', '-', 'X', '/', 'x^y'].includes(label)) handleOperator(label);
          else if (label === '=') calculate();
          else handleInput(label);
        }}
      >
        <Text style={styles.buttonText}>{label}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.displayContainer}>
        <Text style={styles.displayText} numberOfLines={1} adjustsFontSizeToFit>
          {display}
        </Text>
      </View>

      <View style={styles.keypad}>
        {buttons.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.row}>
            {row.map((btn, btnIndex) => renderButton(btn, btnIndex))}
          </View>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    justifyContent: 'flex-end',
    padding: 20,
  },
  displayContainer: {
    backgroundColor: '#8C8C8C',
    height: 120,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    padding: 20,
    marginBottom: 20,
    borderRadius: 5,
  },
  displayText: {
    color: '#333',
    fontSize: 48,
    fontWeight: 'bold',
  },
  keypad: {
    paddingBottom: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  button: {
    width: '22%',
    aspectRatio: 1,
    backgroundColor: '#BDBDBD',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 25,
  },
  buttonText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
  },
});