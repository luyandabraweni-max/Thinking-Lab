require 'json'

package = JSON.parse(File.read(File.join(__dir__, 'package.json')))

Pod::Spec.new do |s|
  s.name = 'TlKiosk'
  s.version = package['version']
  s.summary = package['description']
  s.license = 'Private'
  s.homepage = 'https://2toiq.africa'
  s.author = '2to.iQ'
  s.source = { :path => '.' }
  s.source_files = 'ios/Plugin/**/*.swift'
  s.ios.deployment_target = '14.0'
  s.dependency 'Capacitor'
  s.swift_version = '5.1'
end
