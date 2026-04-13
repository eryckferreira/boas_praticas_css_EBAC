module.exports = function (grunt) {

  // Configuração das tarefas
  grunt.initConfig({

    // Lê o package.json para usar metadados (ex: <%= pkg.name %>)
    pkg: grunt.file.readJSON('package.json'),

    // -------------------------------------------------------
    // TAREFA 1: Compilação do LESS → CSS
    // -------------------------------------------------------
    less: {
      desenvolvimento: {
        options: {
          compress: false,        // CSS legível para desenvolvimento
          yuicompress: false,
          optimization: 2
        },
        files: {
          'dist/css/estilos.css': 'src/less/estilos.less'
        }
      },
      producao: {
        options: {
          compress: true          // CSS minificado para produção
        },
        files: {
          'dist/css/estilos.min.css': 'src/less/estilos.less'
        }
      }
    },

    // -------------------------------------------------------
    // TAREFA 2: Compressão (minificação) do JavaScript
    // -------------------------------------------------------
    uglify: {
      options: {
        banner: '/*! <%= pkg.name %> v<%= pkg.version %> */\n'
      },
      producao: {
        files: {
          'dist/js/app.min.js': ['src/js/app.js']
        }
      }
    },

    // -------------------------------------------------------
    // TAREFA BÔNUS: Watch — recompila ao detectar mudanças
    // -------------------------------------------------------
    watch: {
      less: {
        files: ['src/less/**/*.less'],
        tasks: ['less']
      },
      js: {
        files: ['src/js/**/*.js'],
        tasks: ['uglify']
      }
    }

  });

  // Carrega os plugins instalados
  grunt.loadNpmTasks('grunt-contrib-less');
  grunt.loadNpmTasks('grunt-contrib-uglify');
  grunt.loadNpmTasks('grunt-contrib-watch');

  // Registra a tarefa padrão (executada com: grunt)
  grunt.registerTask('default', ['less', 'uglify']);

  // Tarefa somente para LESS
  grunt.registerTask('compilar-less', ['less']);

  // Tarefa somente para JS
  grunt.registerTask('minificar-js', ['uglify']);

};

// Branch: exercicio_grunt
