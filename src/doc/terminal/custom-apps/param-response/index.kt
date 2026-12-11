import com.google.gson.annotations.SerializedName

data class ParametersResponse(
  @SerializedName("terminalId")
  val terminalId: String,
  @SerializedName("serialNumber")
  val serialNumber: String
)
