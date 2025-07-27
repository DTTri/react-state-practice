# Organizing State Values

## 📚 Introduction

When your component needs to track multiple values, you have a choice:

### Option 1: Multiple State Variables
```typescript
const [size, setSize] = useState(16);
const [bold, setBold] = useState(false);
```

### Option 2: Single State Object
```typescript
const [styles, setStyles] = useState({
  size: 16,
  bold: false
});
```

### 💡 Key Principle
> Use separate states when values change independently. Use an object when values are related or often change together.

---

## 🎯 Exercise: Build a Text Editor

### Task Description
Create a simple text editor that manages font styles using React state.

### Implementation
```typescript
function TextEditor() {
  // Try separate states first
  const [fontSize, setFontSize] = useState(16);
  const [isBold, setIsBold] = useState(false);
  const [textColor, setTextColor] = useState('black');

  // Think about: Would an object be better?
  const [styles, setStyles] = useState({
    fontSize: 16,
    isBold: false,
    textColor: 'black'
  });
}
```

### 🤔 Consider

- **Which approach makes your code clearer?**
- **What happens when you need to reset all values?**
- **How often do these values change together?**
