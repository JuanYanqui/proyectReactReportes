export const allowOnlyLetters = (event) => {
    const inputValue = event.type === 'paste' ? event.clipboardData.getData('text') : event.key;
    if (['ArrowLeft', 'ArrowRight', 'Backspace'].includes(inputValue)) {
      return;
    }
  
    const regex = /^[A-Za-z\s]+$/;
    
  
    if (!regex.test(inputValue)) {
      event.preventDefault();
    }
  };
  export const allowOnlyNumbers = (event) => {
    const inputValue = event.type === 'paste' ? event.clipboardData.getData('text') : event.key;
    
    // Permitir teclas de navegación y retroceso
    if (['ArrowLeft', 'ArrowRight', 'Backspace'].includes(inputValue)) {
      return;
    }
  
    const regex = /^[0-9]+$/;
  
    if (!regex.test(inputValue)) {
      event.preventDefault();
    }
  };
  
  export const avoidSpecialCharacters = (event) => {
    const inputValue = event.type === 'paste' ? event.clipboardData.getData('text') : event.key;
    const regex = /^[a-zA-Z0-9]+$/;
  
    if (!regex.test(inputValue)) {
      event.preventDefault();
    }
  };

