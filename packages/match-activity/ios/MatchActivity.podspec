Pod::Spec.new do |s|
  s.name           = 'MatchActivity'
  s.version        = '1.0.0'
  s.summary        = 'Repro: custom source-only Expo module'
  s.author         = 'repro'
  s.homepage       = 'https://example.com'
  s.platforms      = { :ios => '16.4' }
  s.source         = { git: '' }
  s.static_framework = true
  s.dependency 'ExpoModulesCore'
  s.source_files = "**/*.{h,m,mm,swift,hpp,cpp}"
end
