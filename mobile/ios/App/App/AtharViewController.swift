import UIKit
import Capacitor

/// Registers ATHAR's own native plugins (the widget bridge) with Capacitor.
class AtharViewController: CAPBridgeViewController {
    override open func capacitorDidLoad() {
        bridge?.registerPluginInstance(AtharWidgetPlugin())
    }
}
