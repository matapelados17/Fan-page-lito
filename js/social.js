import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import { getAuth, signInAnonymously } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import { getFirestore, collection, doc, addDoc, setDoc, onSnapshot, query, orderBy, limit, serverTimestamp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';
import { firebaseConfig } from './firebase-config.js';

const $ = s => document.querySelector(s);

async function iniciar() {
  const app = initializeApp(firebaseConfig);
  const db = getFirestore(app);
  const { user } = await signInAnonymously(getAuth(app));

  onSnapshot(collection(db, 'seguidores'), lista => {
    $('#total').textContent = lista.size;
    const sigue = lista.docs.some(d => d.id === user.uid);
    $('#seguir').textContent = sigue ? 'Siguiendo' : 'Seguir';
    $('#seguir').disabled = sigue;
  });
  $('#seguir').addEventListener('click', () =>
    setDoc(doc(db, 'seguidores', user.uid), { fecha: serverTimestamp() }));

  const ultimos = query(collection(db, 'comentarios'), orderBy('fecha', 'desc'), limit(50));
  onSnapshot(ultimos, lista => {
    $('#comentarios').replaceChildren(...lista.docs.map(d => {
      const li = document.createElement('li');
      const nombre = document.createElement('strong');
      nombre.textContent = d.data().nombre;
      li.append(nombre, d.data().mensaje);
      return li;
    }));
  });

  $('#formulario button').disabled = false;
  $('#estado').textContent = '';
  $('#formulario').addEventListener('submit', async e => {
    e.preventDefault();
    const nombre = $('#autor').value.trim();
    const mensaje = $('#mensaje').value.trim();
    if (!nombre || !mensaje) return;
    try {
      await addDoc(collection(db, 'comentarios'), { nombre, mensaje, fecha: serverTimestamp() });
      $('#mensaje').value = '';
      $('#estado').textContent = 'Comentario publicado.';
    } catch {
      $('#estado').textContent = 'No se pudo publicar. Probá de nuevo.';
    }
  });
}

if (firebaseConfig.apiKey !== 'PEGAR') {
  iniciar().catch(() => $('#estado').textContent = 'No se pudo conectar con Firebase.');
}
