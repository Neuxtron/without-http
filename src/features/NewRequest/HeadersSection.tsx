import Collapsable from "../../_components/Collapsable";
import styles from "./styles.module.scss"

export default function HeadersSection() {
  return (
    <Collapsable title="Request Headers" defaultCollapsed={false}>
      {/* TODO headers table */}
      <table className={styles.headersTable}>
        <tbody>
          <tr>
            <td></td>
            <td></td>
          </tr>
          <tr>
            <td></td>
            <td></td>
          </tr>
        </tbody>
      </table>
    </Collapsable>
  )
}
