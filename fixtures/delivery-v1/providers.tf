terraform {
  required_version = "= 1.12.2"
  required_providers {
    dm = {
      source  = "akamai/delivery-manager-preview"
      version = "= 1.0.0"
    }
  }
}
