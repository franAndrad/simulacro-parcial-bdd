import { useState } from 'react';
import './index.css';

const API_URL = '/api/query';

const PDF_QUESTIONS = [
  {
    id: 1,
    type: 'practical',
    question: "1. El comando CREATE TABLE que se presenta a continuación está realizado en base a la tabla Motos... Se pide la reescritura con la definición de las PK y FK e indicando que el atributo Fecha_Lanzamiento no sea inferior a la fecha actual.",
    context: "CREATE TABLE MOTOS (Modelo varchar (10), Marca varchar (2), Cod_Segmento int, Precio float, Fecha_Lanzamiento datetime)",
    expected: "CREATE TABLE MOTOS (\n  Modelo varchar(10),\n  Marca varchar(2),\n  Cod_Segmento int,\n  Precio float,\n  Fecha_Lanzamiento datetime CHECK (Fecha_Lanzamiento >= GETDATE()),\n  PRIMARY KEY (Modelo, Marca),\n  FOREIGN KEY (Cod_Segmento) REFERENCES SEGMENTOS(Cod)\n)"
  },
  {
    id: 2,
    type: 'practical',
    question: "2. Eliminar las motos del segmento 'Deportiva' y que fueron lanzadas al mercado antes del año 2000.",
    expected: "DELETE FROM MOTOS WHERE Cod_Segmento = (SELECT Cod FROM SEGMENTOS WHERE Descrip = 'Deportiva') AND YEAR(Fecha_Lanzamiento) < 2000;"
  },
  {
    id: 3,
    type: 'multiple',
    question: "3. En el diccionario de datos de puede almacenar datos de diversos objetos. Elige las opciones que indican los objetos que crees que almacena:",
    options: [
      { id: 'a', text: 'índices/ vistas/ bloques' },
      { id: 'b', text: 'base de datos/ tablas/ índices' },
      { id: 'c', text: 'triggers/ bloques/ vistas' },
      { id: 'd', text: 'índices/ sinónimos/ vistas', correct: true },
      { id: 'e', text: 'Ninguna es correcta.' }
    ]
  },
  {
    id: 4,
    type: 'multiple',
    question: "4. Señala afirmaciones correctas relacionadas al concepto de una vista desde el análisis del estándar:",
    options: [
      { id: 'a', text: 'No colaboran con la seguridad de la base de datos.' },
      { id: 'b', text: 'Todas las vistas son actualizables.' },
      { id: 'c', text: 'Permite mantener la integridad de los datos.', correct: true },
      { id: 'd', text: 'En su definición se usa una consulta SQL.', correct: true },
      { id: 'e', text: 'Todas son correctas.' }
    ]
  },
  {
    id: 101,
    type: 'multiple',
    question: "Formativa Q1: Señala las opciones correctas si la columna 'n' sólo contiene valores nulos:",
    options: [
      { id: 'a', text: 'COUNT(distinct n) retorna 0.', correct: true },
      { id: 'b', text: 'COUNT(n) retorna NULL.' },
      { id: 'c', text: 'MAX(n) retorna 0.' },
      { id: 'd', text: 'MAX(n) retorna NULL.', correct: true },
      { id: 'e', text: 'AVG(n) retorna NULL.', correct: true }
    ]
  },
  {
    id: 102,
    type: 'multiple',
    question: "Formativa Q5: Selecciona la afirmación correcta sobre consultas sumarias:",
    options: [
      { id: 'a', text: 'La función de columna AVG(n) puede aparecer dentro de la cláusula FROM.' },
      { id: 'b', text: 'La función de columna AVG(n) debe aparecer dentro de la cláusula ORDER BY.' },
      { id: 'c', text: 'Ninguna de las opciones es correcta.', correct: true },
      { id: 'd', text: 'La función de columna AVG(n) puede aparecer dentro de la cláusula WHERE.' },
      { id: 'e', text: 'La función de columna AVG(n) puede aparecer dentro de la cláusula GROUP BY.' }
    ]
  },
  {
    id: 103,
    type: 'multiple',
    question: "Sumativa Q6: Una vista:",
    options: [
      { id: 'a', text: 'En su definición se usa una consulta SQL.', correct: true },
      { id: 'b', text: 'Brinda seguridad porque aleja al usuario final de los datos almacenados.', correct: true },
      { id: 'c', text: 'La definición de la vista se almacena en el diccionario de datos.', correct: true },
      { id: 'd', text: 'Posee datos físicos guardados en la BD.' },
      { id: 'e', text: 'Todas son correctas.' }
    ]
  },
  {
    id: 104,
    type: 'multiple',
    question: "Sumativa Q7: Respecto a los triggers, selecciona las afirmaciones que consideres correctas:",
    options: [
      { id: 'a', text: 'El programador puede controlar la actualización desde la aplicación.' },
      { id: 'b', text: 'Su definición se almacena en el diccionario de datos.', correct: true },
      { id: 'c', text: 'Ninguna de las opciones es correcta.' },
      { id: 'd', text: 'Se puede programar que se ejecute automáticamente con cualquier sentencia DML.', correct: true }
    ]
  },
  {
    id: 105,
    type: 'multiple',
    question: "Ejemplo Sumativa Q3: Respecto a los triggers, selecciona las afirmaciones que consideres correctas:",
    options: [
      { id: 'a', text: 'El programador puede controlar la actualización desde la aplicación.' },
      { id: 'b', text: 'Permite aumentar la complejidad de los programas de aplicaciones.' },
      { id: 'c', text: 'Se puede programar que se ejecute automáticamente con cualquier sentencia DML.', correct: true },
      { id: 'd', text: 'Su definición se almacena en el diccionario de datos.', correct: true },
      { id: 'e', text: 'Ninguna de las opciones es correcta.' }
    ]
  },
  {
    id: 106,
    type: 'multiple',
    question: "Ejemplo Sumativa Q4: En una consulta con una sola tabla se puede incluir:",
    options: [
      { id: 'a', text: 'Funciones sumarias.', correct: true },
      { id: 'b', text: 'Test de Rango.', correct: true },
      { id: 'c', text: 'Referencia externa.' },
      { id: 'd', text: 'Composición externa.' },
      { id: 'e', text: 'Agrupamiento.', correct: true }
    ]
  },
  {
    id: 107,
    type: 'multiple',
    question: "Pregunta 1: ¿Cuál de las siguientes situaciones NO viola la integridad referencial?",
    options: [
      { id: 'a', text: 'Insertar una fila en una tabla hija con un valor de FK que no existe en la tabla padre.' },
      { id: 'b', text: 'Eliminar una fila padre que tiene filas hijas asociadas, cuando la regla es RESTRICT.' },
      { id: 'c', text: 'Actualizar la PK de una tabla padre cuando no existe ninguna fila hija con ese valor.', correct: true },
      { id: 'd', text: 'Insertar una fila en una tabla hija con FK en NULL, cuando la columna permite nulos.', correct: true },
      { id: 'e', text: 'Insertar una fila con PK duplicada en la tabla padre.' }
    ]
  },
  {
    id: 108,
    type: 'multiple',
    question: "Pregunta 2: Indicá cuáles de las siguientes afirmaciones sobre la restricción CHECK son correctas:",
    options: [
      { id: 'a', text: 'CHECK se especifica como parte de la sentencia CREATE TABLE o ALTER TABLE.', correct: true },
      { id: 'b', text: 'CHECK puede comparar el valor de una columna con el valor de otra columna de la misma tabla.', correct: true },
      { id: 'c', text: 'CHECK puede referenciar datos de otras tablas para validar el valor ingresado.' },
      { id: 'd', text: 'Si un INSERT viola un CHECK, el DBMS rechaza la operación y devuelve un error.', correct: true },
      { id: 'e', text: 'CHECK y NOT NULL son equivalentes y producen el mismo efecto.' }
    ]
  },
  {
    id: 109,
    type: 'multiple',
    question: "Pregunta 3: Ante la eliminación de una fila padre, ¿qué ocurre con las filas hijas según cada regla?",
    options: [
      { id: 'a', text: 'CASCADE: las filas hijas se eliminan automáticamente junto con la fila padre.', correct: true },
      { id: 'b', text: 'RESTRICT: las filas hijas se ponen en NULL automáticamente.' },
      { id: 'c', text: 'SET NULL: el valor de la FK en las filas hijas pasa a NULL.', correct: true },
      { id: 'd', text: 'SET DEFAULT: el valor de la FK en las filas hijas toma el valor por defecto definido para esa columna.', correct: true },
      { id: 'e', text: 'RESTRICT: la eliminación se permite aunque existan filas hijas.' }
    ]
  },
  {
    id: 110,
    type: 'multiple',
    question: "Pregunta 4: Analizá el comando CREATE VIEW v_motos_caras y señalá las afirmaciones verdaderas:",
    options: [
      { id: 'a', text: 'La vista v_motos_caras almacena físicamente las filas que cumplen la condición.' },
      { id: 'b', text: 'Si se agrega una moto con Precio = 400000 a la tabla Motos, aparecerá en la vista.', correct: true },
      { id: 'c', text: 'Es posible hacer SELECT * FROM v_motos_caras exactamente igual que sobre una tabla.', correct: true },
      { id: 'd', text: 'La definición de la vista (la consulta SQL) se guarda en el diccionario de datos.', correct: true },
      { id: 'e', text: 'Al eliminar la tabla Motos, la vista sigue funcionando correctamente.' }
    ]
  },
  {
    id: 111,
    type: 'multiple',
    question: "Pregunta 5: ¿Cuáles de los siguientes objetos están contenidos en el catálogo del sistema (diccionario de datos)?",
    options: [
      { id: 'a', text: 'Nombre y propietario de cada tabla de la base de datos.', correct: true },
      { id: 'b', text: 'Los datos almacenados por los usuarios en las tablas.' },
      { id: 'c', text: 'Los privilegios concedidos a cada usuario sobre los objetos de la BD.', correct: true },
      { id: 'd', text: 'La definición (consulta SQL) de cada vista creada.', correct: true },
      { id: 'e', text: 'El contenido de los archivos de log del sistema operativo.' }
    ]
  },
  {
    id: 112,
    type: 'multiple',
    question: "Pregunta 6: Señalá las afirmaciones correctas sobre las restricciones de actualización de las vistas:",
    options: [
      { id: 'a', text: 'Una vista simple que refleja una sola tabla generalmente permite INSERT, UPDATE y DELETE.', correct: true },
      { id: 'b', text: 'Una vista definida con GROUP BY siempre puede actualizarse sin restricciones.' },
      { id: 'c', text: 'Si una vista une varias tablas con JOIN, el DBMS puede no saber a cuál tabla enviar la actualización.', correct: true },
      { id: 'd', text: 'Todas las vistas definidas en el estándar SQL son actualizables.' },
      { id: 'e', text: 'Una vista de solo lectura puede consultarse con SELECT pero no modificarse con DML.', correct: true }
    ]
  },
  {
    id: 113,
    type: 'multiple',
    question: "Pregunta 7: Observá el fragmento CREATE PROCEDURE sp_actualizar_precio y señalá las correctas:",
    options: [
      { id: 'a', text: 'El procedimiento acepta dos parámetros de entrada: el modelo y el porcentaje de aumento.', correct: true },
      { id: 'b', text: 'Si no existe ninguna moto con el modelo indicado, el procedimiento lanza un error automáticamente.' },
      { id: 'c', text: 'El procedimiento modifica directamente datos de la tabla Motos.', correct: true },
      { id: 'd', text: 'Para ejecutar este procedimiento se usa la sentencia EXEC sp_actualizar_precio.', correct: true },
      { id: 'e', text: 'El procedimiento devuelve como resultado las filas actualizadas de la tabla Motos.' }
    ]
  },
  {
    id: 114,
    type: 'multiple',
    question: "Pregunta 8: ¿Cuáles de las siguientes afirmaciones sobre los triggers son correctas?",
    options: [
      { id: 'a', text: 'Un trigger se activa automáticamente cuando ocurre un evento INSERT, UPDATE o DELETE en la tabla asociada.', correct: true },
      { id: 'b', text: 'Una desventaja de los triggers es que generan reglas ocultas que el programador no controla directamente.', correct: true },
      { id: 'c', text: 'Los triggers no pueden contener sentencias SQL de modificación de datos (DML).' },
      { id: 'd', text: 'Usar triggers para almacenar reglas comerciales evita duplicar esa lógica en varios programas de aplicación.', correct: true },
      { id: 'e', text: 'Los triggers se ejecutan únicamente cuando el usuario los llama de forma explícita.' }
    ]
  },
  {
    id: 115,
    type: 'multiple',
    question: "Pregunta 9: Sobre la gestión de privilegios en SQL, señalá las afirmaciones correctas:",
    options: [
      { id: 'a', text: 'La sentencia GRANT permite otorgar privilegios de SELECT, INSERT, UPDATE o DELETE sobre un objeto.', correct: true },
      { id: 'b', text: 'Un usuario que recibió SELECT con GRANT OPTION puede transferir ese privilegio a otro usuario.', correct: true },
      { id: 'c', text: 'La sentencia REVOKE solo puede ser ejecutada por el usuario que otorgó el privilegio originalmente.' },
      { id: 'd', text: 'Si se revoca un privilegio a un usuario que lo transfirió a otro, el segundo también lo pierde.', correct: true },
      { id: 'e', text: 'Todo usuario de la base de datos tiene por defecto privilegios de SELECT sobre todas las tablas.' }
    ]
  },
  {
    id: 116,
    type: 'multiple',
    question: "Pregunta 10: ¿Cuáles de las siguientes afirmaciones sobre COMMIT y ROLLBACK son correctas?",
    options: [
      { id: 'a', text: 'COMMIT confirma todos los cambios realizados durante la transacción y los hace permanentes.', correct: true },
      { id: 'b', text: 'ROLLBACK deshace todos los cambios efectuados desde el inicio de la transacción.', correct: true },
      { id: 'c', text: 'Luego de un COMMIT, es posible deshacer los cambios con un ROLLBACK posterior.' },
      { id: 'd', text: 'El log de transacciones guarda imágenes "antes" y "después" de cada fila modificada.', correct: true },
      { id: 'e', text: 'Si el programa termina abruptamente sin COMMIT, el DBMS realiza un ROLLBACK automático.', correct: true }
    ]
  },
  {
    id: 117,
    type: 'multiple',
    question: "Pregunta 11: Señalá cuáles de los siguientes escenarios corresponden al problema de la actualización perdida:",
    options: [
      { id: 'a', text: 'Dos transacciones leen el mismo stock, cada una descuenta su pedido, y la segunda sobreescribe el resultado de la primera.', correct: true },
      { id: 'b', text: 'Una transacción lee datos que otra transacción modificó pero todavía no confirmó.' },
      { id: 'c', text: 'Una transacción lee el mismo dato dos veces y obtiene valores diferentes porque otra transacción realizó un COMMIT.' },
      { id: 'd', text: 'Dos programas leen el mismo saldo bancario y ambos realizan un depósito calculado sobre ese saldo inicial, perdiendo uno.', correct: true },
      { id: 'e', text: 'Un usuario consulta un informe y, mientras lo revisa, otra transacción inserta una fila nueva que cambia el total.' }
    ]
  },
  {
    id: 118,
    type: 'multiple',
    question: "Pregunta 12: Sobre el cerramiento (locking), señalá las afirmaciones correctas:",
    options: [
      { id: 'a', text: 'El cierre compartido permite que varias transacciones lean los mismos datos simultáneamente.', correct: true },
      { id: 'b', text: 'El cierre exclusivo se aplica cuando una transacción desea modificar datos, bloqueando el acceso de otras.', correct: true },
      { id: 'c', text: 'El cerramiento a nivel de fila permite mayor concurrencia que el cerramiento a nivel de tabla.', correct: true },
      { id: 'd', text: 'Un interbloqueo (deadlock) ocurre cuando dos transacciones se esperan mutuamente para liberar recursos.', correct: true },
      { id: 'e', text: 'El parámetro "plazo de cierre" define cuántas filas puede bloquear simultáneamente una transacción.' }
    ]
  },
  {
    id: 7,
    type: 'practical',
    question: "7. Mostrar apellido, nombre y fecha de nacimiento de los empleados nacidos entre los años 1990 y 2000, con apellidos que comiencen con A o B. Ordenar el listado en forma alfabética por apellido y nombre.",
    expected: "SELECT Apellido, Nombre, Fec_nac FROM EMPLEADOS WHERE YEAR(Fec_nac) BETWEEN 1990 AND 2000 AND (Apellido LIKE 'A%' OR Apellido LIKE 'B%') ORDER BY Apellido ASC, Nombre ASC;"
  },
  {
    id: 8,
    type: 'practical',
    question: "8. Listar todas las motos con sus características. Incluir en el listado: modelo, marca, descripción del segmento (con alias 'Segmento'), nombre de la característica (con alias 'Caracteristica') y valor.",
    expected: "SELECT M.Modelo, M.Marca, S.Descrip AS Segmento, C.Nombre AS Caracteristica, CM.Valor FROM MOTOS M JOIN SEGMENTOS S ON M.Cod_Segmento = S.Cod JOIN CARACTxMOTO CM ON M.Modelo = CM.Modelo AND M.Marca = CM.Marca JOIN CARACTERISTICAS C ON CM.Cod_caracteristica = C.Cod;"
  },
  {
    id: 9,
    type: 'practical',
    question: "9. Mostrar id y nombre de ciudad, junto con la cantidad de clientes (con alias 'Cantidad_Clientes') que son de esa ciudad, pero sólo cuando la cantidad de clientes en la ciudad sea mayor a 300.",
    expected: "SELECT CI.Id, CI.Nombre, COUNT(CL.Nro_doc) AS Cantidad_Clientes FROM CIUDADES CI JOIN CLIENTES CL ON CI.Id = CL.Ciudad GROUP BY CI.Id, CI.Nombre HAVING COUNT(CL.Nro_doc) > 300;"
  },
  {
    id: 10,
    type: 'practical',
    question: "10. Mostrar código y descripción de las formas de pago que no se han utilizado en ventas durante el año actual pero que si se han sido utilizadas en ventas el año pasado.",
    expected: "SELECT Cod, Descrip FROM FORMAS_PAGO WHERE Cod NOT IN (SELECT Cod_forma_pago FROM VENTAS WHERE YEAR(Fecha) = YEAR(GETDATE())) AND Cod IN (SELECT Cod_forma_pago FROM VENTAS WHERE YEAR(Fecha) = YEAR(GETDATE()) - 1);"
  },
  {
    id: 11,
    type: 'practical',
    question: "11. Mostrar legajo, nombre y apellido, junto con el total vendido en dinero (monto, con alias 'Total_Vendido') del vendedor que más motos del modelo 'Sahara' vendió.",
    expected: "SELECT E.Legajo, E.Nombre, E.Apellido, SUM(V.Monto) AS Total_Vendido FROM EMPLEADOS E JOIN VENTAS V ON E.Legajo = V.Legajo_vend WHERE V.Modelo = 'Sahara' GROUP BY E.Legajo, E.Nombre, E.Apellido HAVING COUNT(1) >= ALL ( SELECT COUNT(1) FROM VENTAS V2 WHERE V2.Modelo = 'Sahara' GROUP BY V2.Legajo_vend );"
  }
];

const ADDITIONAL_QUERIES = [
  {
    title: "0. Consulta de Prueba Básica",
    description: "Mostrar las motos con precio mayor a 1000.",
    expected: "SELECT * FROM MOTOS WHERE Precio > 1000;"
  },
  {
    title: "1. Clientes que no compraron",
    description: "Mostrar todos los clientes que no tienen ventas registradas.",
    expected: "SELECT c.* FROM CLIENTES c WHERE NOT EXISTS ( SELECT 1 FROM VENTAS v WHERE v.Nro_doc_cli = c.Nro_doc AND v.Tipo_doc_cli = c.Tipo_doc )"
  },
  {
    title: "2. Cliente con más compras",
    description: "Cuál es el cliente con más ventas en total. (Usar alias 'cant_ventas' para el conteo)",
    expected: "SELECT c.Tipo_doc, c.Nro_doc, c.Apellido, c.Nombres, COUNT(1) as cant_ventas FROM CLIENTES c JOIN VENTAS v ON c.Nro_doc = v.Nro_doc_cli AND c.Tipo_doc = v.Tipo_doc_cli GROUP BY c.Tipo_doc, c.Nro_doc, c.Apellido, c.Nombres HAVING COUNT(1) >= ALL (SELECT COUNT(1) FROM VENTAS v2 GROUP BY v2.Nro_doc_cli, v2.Tipo_doc_cli )"
  },
  {
    title: "3. Cliente con más facturas por mes (Año Actual)",
    description: "Cuál es el cliente con más compras en cada mes del año actual. (Usar alias 'Mes' para el mes y 'cant_facturas' para el conteo)",
    expected: "SELECT c.Tipo_doc, c.Nro_doc, c.Apellido, c.Nombres, MONTH(v.Fecha) AS Mes, COUNT(1) as cant_facturas FROM CLIENTES c JOIN VENTAS v ON c.Nro_doc = v.Nro_doc_cli AND c.Tipo_doc = v.Tipo_doc_cli WHERE YEAR(GETDATE()) = YEAR(v.Fecha) GROUP BY c.Tipo_doc, c.Nro_doc, c.Apellido, c.Nombres, YEAR(v.Fecha), MONTH(v.Fecha) HAVING COUNT(1) >= ALL (SELECT COUNT(1) FROM VENTAS v2 WHERE YEAR(v2.Fecha) = YEAR(v.Fecha) AND MONTH(v2.Fecha) = MONTH(v.Fecha) GROUP BY v2.Nro_doc_cli, v2.Tipo_doc_cli )"
  },
  {
    title: "4. Cliente que compró a más vendedores distintos",
    description: "Mostrar id (nro_doc) y apellido/nombre del cliente que compró motos a la mayor cantidad de empleados diferentes. (Usar alias 'cant_vendedores')",
    expected: "SELECT c.Nro_doc, c.Apellido, c.Nombres, COUNT(DISTINCT v.Legajo_vend) as cant_vendedores FROM CLIENTES c JOIN VENTAS v ON c.Nro_doc = v.Nro_doc_cli AND c.Tipo_doc = v.Tipo_doc_cli GROUP BY c.Nro_doc, c.Apellido, c.Nombres HAVING COUNT(DISTINCT v.Legajo_vend) >= ALL ( SELECT COUNT(DISTINCT v2.Legajo_vend) FROM VENTAS v2 GROUP BY v2.Nro_doc_cli, v2.Tipo_doc_cli )"
  },
  {
    title: "5. Ventas de una moto en particular",
    description: "Mostrar todos los datos de las ventas donde se vendió la moto modelo 'Sahara'.",
    expected: "SELECT v.* FROM VENTAS v WHERE v.Modelo = 'Sahara';"
  },
  {
    title: "6. La venta más antigua",
    description: "Mostrar los datos de la venta o ticket más viejo en la base de datos.",
    expected: "SELECT * FROM VENTAS v WHERE v.Fecha = (SELECT MIN(Fecha) FROM VENTAS);"
  },
  {
    title: "7. La moto más vendida",
    description: "Mostrar la marca y modelo de la moto con mayor cantidad de ventas. (Usar alias 'total_ventas')",
    expected: "SELECT v.Modelo, v.Marca, COUNT(1) as total_ventas FROM VENTAS v GROUP BY v.Modelo, v.Marca HAVING COUNT(1) >= ALL ( SELECT COUNT(1) FROM VENTAS v2 GROUP BY v2.Modelo, v2.Marca )"
  }
];

function QueryRunner({ expectedQuery = '', placeholder = 'Escribe tu consulta SQL aquí...' }) {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const [isValidated, setIsValidated] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  // Convierte un array de objetos (filas) a un string comparable ignorando diferencias menores
  const normalizeData = (data) => {
    return JSON.stringify(data.map(row => {
      const newRow = {};
      Object.keys(row).sort().forEach(k => {
        newRow[k.toLowerCase()] = String(row[k]).trim().toLowerCase();
      });
      return newRow;
    }));
  };

  const runQuery = async () => {
    setLoading(true);
    setError(null);
    setResult(null);
    setIsValidated(false);

    try {
      // Ejecutar la consulta del usuario
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query })
      });
      const data = await response.json();
      
      if (!data.success) {
        setError(data.error);
        setLoading(false);
        return;
      }
      setResult(data);

      // Si existe una query esperada, validamos contra ella en segundo plano
      if (expectedQuery) {
        // Validación básica si es un DELETE (no retorna rows en mssql-node a menos que uses OUTPUT, pero rowsAffected sí)
        if (expectedQuery.trim().toUpperCase().startsWith('DELETE')) {
           if (query.trim().toUpperCase().startsWith('DELETE')) {
             setIsValidated(true);
             setIsCorrect(true);
           }
        } else {
          const expResponse = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ query: expectedQuery })
          });
          const expData = await expResponse.json();

          if (expData.success) {
            const userStr = normalizeData(data.data || []);
            const expStr = normalizeData(expData.data || []);
            setIsValidated(true);
            setIsCorrect(userStr === expStr);
          }
        }
      }

    } catch (err) {
      setError("Error de conexión con el servidor. ¿Está el backend corriendo?");
    }
    setLoading(false);
  };

  return (
    <div className="query-runner">
      <textarea 
        className="query-editor" 
        value={query} 
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
      />
      
      <div style={{display: 'flex', gap: '1rem', flexWrap: 'wrap'}}>
        <button className="btn" onClick={runQuery} disabled={loading || !query.trim()}>
          {loading ? 'Ejecutando...' : '▶ Validar Consulta'}
        </button>
        {expectedQuery && (
          <button className="btn btn-secondary" onClick={() => setShowSolution(!showSolution)}>
            {showSolution ? 'Ocultar Solución' : '💡 Ver Solución'}
          </button>
        )}
      </div>

      {showSolution && expectedQuery && (
        <div style={{marginTop: '1rem', background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '8px'}}>
          <strong style={{color: '#a78bfa'}}>Solución Esperada:</strong>
          <pre style={{whiteSpace: 'pre-wrap', marginTop: '0.5rem'}}>{expectedQuery}</pre>
        </div>
      )}

      {error && <div className="alert">{error}</div>}
      
      {result && (
        <div className="result-container">
          {isValidated && (
            <div className={isCorrect ? 'alert-success' : 'alert'} style={{marginTop: '1rem'}}>
              {isCorrect 
                ? '✅ ¡Excelente! Tu consulta retornó los mismos datos que la respuesta esperada.' 
                : '❌ La consulta se ejecutó sin errores, pero los datos retornados no coinciden con la respuesta esperada.'}
            </div>
          )}

          {!isValidated && (
            <div className="alert-success" style={{marginTop: '1rem'}}>
              Consulta ejecutada con éxito.
            </div>
          )}

          <p style={{marginTop: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)'}}>
            Filas obtenidas: {result.data?.length || 0} | Filas afectadas: {result.rowsAffected?.join(', ') || 0}
          </p>

          {!expectedQuery && result.data && result.data.length > 0 && (
            <div className="result-table-container">
              <table className="result-table">
                <thead>
                  <tr>
                    {Object.keys(result.data[0]).map((col) => (
                      <th key={col}>{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {result.data.map((row, i) => (
                    <tr key={i}>
                      {Object.values(row).map((val, j) => (
                        <td key={j}>{val !== null ? val.toString() : 'NULL'}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function TheoryQuiz() {
  const [answers, setAnswers] = useState({});
  const [validated, setValidated] = useState({});

  const handleSelect = (qId, optionId, isMulti) => {
    if (validated[qId]) return; // prevent changing after validation
    setAnswers(prev => {
      const current = prev[qId] || [];
      if (isMulti) {
        if (current.includes(optionId)) return { ...prev, [qId]: current.filter(id => id !== optionId) };
        return { ...prev, [qId]: [...current, optionId] };
      }
      return { ...prev, [qId]: [optionId] };
    });
  };

  const validateQ = (qId) => {
    setValidated(prev => ({ ...prev, [qId]: true }));
  };

  return (
    <div>
      {PDF_QUESTIONS.filter(q => q.type !== 'practical').map(q => (
        <div className="card" key={q.id}>
          <div className="card-title">{q.question}</div>
          {q.context && <pre className="query-editor" style={{minHeight:'auto', marginBottom:'1rem'}}>{q.context}</pre>}
          
          {q.type === 'multiple' ? (
            <div>
              <div className="quiz-options">
                {q.options.map(opt => {
                  const isSelected = (answers[q.id] || []).includes(opt.id);
                  const showValidation = validated[q.id];
                  
                  let optStyle = {};
                  if (showValidation) {
                    if (opt.correct) optStyle = { background: 'rgba(16, 185, 129, 0.2)', borderColor: 'var(--accent)' };
                    else if (isSelected && !opt.correct) optStyle = { background: 'rgba(239, 68, 68, 0.2)', borderColor: 'var(--danger)' };
                  }

                  return (
                    <div 
                      key={opt.id} 
                      className={`quiz-option ${isSelected && !showValidation ? 'selected' : ''}`}
                      style={optStyle}
                      onClick={() => handleSelect(q.id, opt.id, true)}
                    >
                      <div style={{width: '20px', height: '20px', border: '2px solid', borderRadius: '4px', borderColor: isSelected ? 'var(--primary)' : 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                        {isSelected && <div style={{width: '10px', height: '10px', background: 'var(--primary)', borderRadius: '2px'}} />}
                      </div>
                      {opt.id}. {opt.text}
                    </div>
                  );
                })}
              </div>
              <button className="btn" style={{marginTop: '1rem'}} onClick={() => validateQ(q.id)} disabled={validated[q.id] || !(answers[q.id]?.length > 0)}>
                {validated[q.id] ? 'Validado' : 'Validar Respuesta'}
              </button>
            </div>
          ) : (
            <div>
              <textarea className="quiz-input" placeholder="Escribe tu respuesta aquí..." />
              <button className="btn btn-secondary" onClick={() => alert("Respuesta esperada:\n" + q.answer)}>Ver Solución Sugerida</button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function PracticalQueries() {
  return (
    <div>
      {PDF_QUESTIONS.filter(q => q.type === 'practical').map(q => (
        <div className="card" key={q.id}>
          <img src="/image.png" alt="Esquema Base de Datos" style={{width: '100%', maxWidth: '600px', height: 'auto', margin: '0 auto', display: 'block', borderRadius: '8px', marginBottom: '1rem', border: '1px solid var(--border-color)'}} />
          <div className="card-title">{q.question}</div>
          <QueryRunner expectedQuery={q.expected} />
        </div>
      ))}
    </div>
  );
}

function AdditionalQueries() {
  return (
    <div>
      {ADDITIONAL_QUERIES.map((q, i) => (
        <div className="card" key={i}>
          <img src="/image.png" alt="Esquema Base de Datos" style={{width: '100%', maxWidth: '600px', height: 'auto', margin: '0 auto', display: 'block', borderRadius: '8px', marginBottom: '1rem', border: '1px solid var(--border-color)'}} />
          <div className="card-title">{q.title}</div>
          <p style={{marginBottom: '1rem', color: 'var(--text-muted)'}}>{q.description}</p>
          <QueryRunner expectedQuery={q.expected} />
        </div>
      ))}
    </div>
  );
}

function App() {
  const [tab, setTab] = useState('quiz');

  return (
    <div className="app-container">
      <div className="sidebar">
        <h1>SQL Simulator</h1>
        <div className={`nav-item ${tab === 'quiz' ? 'active' : ''}`} onClick={() => setTab('quiz')}>
          📝 Cuestionario Teórico
        </div>
        <div className={`nav-item ${tab === 'practical' ? 'active' : ''}`} onClick={() => setTab('practical')}>
          💻 Consultas Prácticas (PDF)
        </div>
        <div className={`nav-item ${tab === 'additional' ? 'active' : ''}`} onClick={() => setTab('additional')}>
          📚 Consultas Adicionales
        </div>
        <div className={`nav-item ${tab === 'free' ? 'active' : ''}`} onClick={() => setTab('free')}>
          ⚡ Editor SQL Libre
        </div>
      </div>
      
      <div className="main-content">
        <div className="header">
          <h2>Simulador de Evaluación SQL Server</h2>
          <p>
            Verifica la sintaxis de tus consultas directamente contra una base de datos SQL Server.
          </p>
        </div>

        {tab === 'quiz' && <TheoryQuiz />}
        {tab === 'practical' && <PracticalQueries />}
        {tab === 'additional' && <AdditionalQueries />}
        {tab === 'free' && (
          <div className="card">
            <div className="card-title">Editor Libre</div>
            <p style={{marginBottom: '1rem', color: 'var(--text-muted)'}}>
              Ejecuta cualquier consulta SQL sobre la base de datos `SimulacroDB`.
            </p>
            <QueryRunner />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
