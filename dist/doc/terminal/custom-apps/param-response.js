const kt = `import com.google.gson.annotations.SerializedName

data class ParametersResponse(
  @SerializedName("terminalId")
  val terminalId: String,
  @SerializedName("serialNumber")
  val serialNumber: String
)
`

const java = `import com.google.gson.annotations.SerializedName;

public class ParametersResponse {
  @SerializedName("terminalId")
  private final String terminalId;
  @SerializedName("serialNumber")
  private final String serialNumber;

  public ParametersResponse(String terminalId, String serialNumber) {
    this.terminalId = terminalId;
    this.serialNumber = serialNumber;
  }

  public String getTerminalId() {
    return terminalId;
  }

  public String getSerialNumber() {
    return serialNumber;
  }
}
`

export {kt, java}