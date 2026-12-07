//
//  Generated file. Do not edit.
//

// clang-format off

#include "generated_plugin_registrant.h"

#include <pandatext/panda_text_services_plugin.h>

void fl_register_plugins(FlPluginRegistry* registry) {
  g_autoptr(FlPluginRegistrar) pandatext_registrar =
      fl_plugin_registry_get_registrar_for_plugin(registry, "PandaTextServicesPlugin");
  panda_text_services_plugin_register_with_registrar(pandatext_registrar);
}
