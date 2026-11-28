import ExpoModulesCore
import ActivityKit

public class MatchActivityModule: Module {
  public func definition() -> ModuleDefinition {
    Name("MatchActivity")

    Function("hello") { () -> String in
      if #available(iOS 16.1, *) {
        return "hello from MatchActivity (ActivityKit available)"
      }
      return "hello from MatchActivity"
    }
  }
}
