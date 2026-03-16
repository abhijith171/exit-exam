function Table() {
  return (
    <div className="table">

      <h3>Recent Users</h3>

      <table>

        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>John</td>
            <td>john@email.com</td>
            <td>Active</td>
          </tr>

          <tr>
            <td>Sarah</td>
            <td>sarah@email.com</td>
            <td>Active</td>
          </tr>

          <tr>
            <td>Mike</td>
            <td>mike@email.com</td>
            <td>Pending</td>
          </tr>

        </tbody>

      </table>

    </div>
  );
}

export default Table;