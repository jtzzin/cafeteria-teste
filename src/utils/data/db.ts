import * as SQLite from 'expo-sqlite';
const db = SQLite.openDatabase('cafeteria.db');


export function initDB() {
  db.transaction((tx: SQLite.SQLTransaction) => {
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS pedidos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        endereco TEXT NOT NULL,
        total REAL NOT NULL,
        data TEXT NOT NULL
      );`,
      [],
      () => console.log('✅ Banco de dados pronto'),
      (_tx, error) => {
        console.error('❌ Erro ao criar tabela:', error);
        return false;
      }
    );
  });
}

export function addPedido(endereco: string, total: number) {
  const data = new Date().toISOString();
  db.transaction((tx: SQLite.SQLTransaction) => {
    tx.executeSql(
      'INSERT INTO pedidos (endereco, total, data) VALUES (?, ?, ?);',
      [endereco, total, data],
      () => console.log('✅ Pedido salvo com sucesso'),
      (_tx, error) => {
        console.error('❌ Erro ao salvar pedido:', error);
        return false;
      }
    );
  });
}

export function getPedidos(): Promise<any[]> {
  return new Promise((resolve, reject) => {
    db.transaction((tx: SQLite.SQLTransaction) => {
      tx.executeSql(
        'SELECT * FROM pedidos;',
        [],
        (_tx, result) => resolve(result.rows._array),
        (_tx, error) => {
          console.error('❌ Erro ao buscar pedidos:', error);
          reject(error);
          return false;
        }
      );
    });
  });
}
