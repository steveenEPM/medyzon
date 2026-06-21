// src/utils/toast.ts
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';


type ToastIcon = 'success' | 'error' | 'warning' | 'info';
// Creamos la instancia configurada del Toast
export const showToast = (title: string, icon: ToastIcon = "success") => {
  Swal.mixin({
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true,
    // 🔽 ESTA ES LA CLAVE: Forzar que el contenedor del toast mantenga su tamaño correcto
    customClass: {
      popup: 'swal2-toast-custom'
    },
    didOpen: (toast) => {
      toast.onmouseenter = Swal.stopTimer;
      toast.onmouseleave = Swal.resumeTimer;
    }
  }).fire({
    icon,
    title
  });
};



export const swalAlert = (title: string = "Solicitud exitosa", icon: ToastIcon = "success"): void => {
  Swal.fire({
    title,
    icon,
    draggable: true,
    timer: 3000,
    timerProgressBar: true,
  });
};




const MySwal = withReactContent(Swal);

interface CardData {
  number: string;
  expiry: string;
  cvc: string;
}
// Esta es la función que dispara todo el flujo de SweetAlert2
export const ejecutarPasarelaPago = async () => {
  const { value: formValues } = await MySwal.fire<CardData>({
    title: 'Información de Pago',
    html: (
      <div style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div>
          <label htmlFor="card-number" style={{ display: 'block', marginBottom: '4px', fontWeight: 'bold', fontSize: '14px' }}>
            Número de Tarjeta
          </label>
          <input 
            id="card-number" 
            className="swal2-input" 
            placeholder="XXXX XXXX XXXX XXXX" 
            maxLength={19} 
            style={{ width: '100%', margin: 0, boxSizing: 'border-box' }} 
          />
        </div>
        
        <div style={{ display: 'flex', gap: '12px' }}>
          <div style={{ flex: 1 }}>
            <label htmlFor="card-expiry" style={{ display: 'block', marginBottom: '4px', fontWeight: 'bold', fontSize: '14px' }}>
              Expira (MM/AA)
            </label>
            <input 
              id="card-expiry" 
              className="swal2-input" 
              placeholder="MM/AA" 
              maxLength={5} 
              style={{ width: '100%', margin: 0, boxSizing: 'border-box' }} 
            />
          </div>
          <div style={{ flex: 1 }}>
            <label htmlFor="card-cvc" style={{ display: 'block', marginBottom: '4px', fontWeight: 'bold', fontSize: '14px' }}>
              CVC
            </label>
            <input 
              id="card-cvc" 
              className="swal2-input" 
              type="password"
              placeholder="123" 
              maxLength={4} 
              style={{ width: '100%', margin: 0, boxSizing: 'border-box' }} 
            />
          </div>
        </div>
      </div>
    ),
    focusConfirm: false,
    showCancelButton: true,
    confirmButtonText: 'Pagar Ahora',
    cancelButtonText: 'Cancelar',
    confirmButtonColor: '#3B82F6', // Combinando con tu azul
    preConfirm: () => {
      const numberInput = document.getElementById('card-number') as HTMLInputElement;
      const expiryInput = document.getElementById('card-expiry') as HTMLInputElement;
      const cvcInput = document.getElementById('card-cvc') as HTMLInputElement;

      const number = numberInput?.value.replace(/\s+/g, '') || '';
      const expiry = expiryInput?.value || '';
      const cvc = cvcInput?.value || '';

      if (!number || number.length < 16) {
        MySwal.showValidationMessage('Por favor, ingresa los 16 dígitos de la tarjeta');
        return false;
      }
      if (!expiry || !expiry.includes('/')) {
        MySwal.showValidationMessage('Formato de expiración inválido (MM/AA)');
        return false;
      }
      if (!cvc || cvc.length < 3) {
        MySwal.showValidationMessage('CVC inválido');
        return false;
      }

      return { number, expiry, cvc };
    }
  });

  if (formValues) {
    // Alerta de Carga
    MySwal.fire({
      title: 'Procesando pago...',
      text: 'Validando tu tarjeta de crédito/débito',
      allowOutsideClick: false,
      didOpen: () => {
        MySwal.showLoading();
      }
    });

    // Simulación de respuesta bancaria exitosa
    setTimeout(() => {
      MySwal.fire({
        icon: 'success',
        title: '¡Compra Exitosa!',
        text: 'La tarjeta fue validada y tu compra en el carrito se completó.',
        confirmButtonColor: '#10B981' // Verde success
      });
    }, 2500);
  }
};