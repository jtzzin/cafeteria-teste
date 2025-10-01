declare module "expo-sqlite" {
  export interface SQLResultSetRowList {
    length: number;
    item: (index: number) => any;
    _array: any[];
  }

  export interface SQLResultSet {
    insertId?: number;
    rows: SQLResultSetRowList;
    rowsAffected: number;
  }

  export interface SQLTransaction {
    executeSql: (
      sqlStatement: string,
      args?: any[],
      callback?: (transaction: SQLTransaction, resultSet: SQLResultSet) => void,
      errorCallback?: (transaction: SQLTransaction, error: Error) => void
    ) => void;
  }
}
