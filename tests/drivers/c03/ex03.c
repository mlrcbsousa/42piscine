#include "../driver.h"

char	*ft_strncat(char *dest, char *src, unsigned int nb);

/* triples: dest src nb */
int	main(int argc, char **argv)
{
	INPUTS("Hello, ", "world", "3", "abc", "def", "10", "", "xyz", "0");
	for (int i = 0; i + 2 < n_in; i += 3)
	{
		unsigned int	nb = atoi(in[i + 2]);
		size_t			len = strlen(in[i]) + strlen(in[i + 1]) + 1;
		char			*a = malloc(len), *b = malloc(len);
		char			*r;

		strcpy(a, in[i]);
		strcpy(b, in[i]);
		r = ft_strncat(a, in[i + 1], nb);
		strncat(b, in[i + 1], nb);
		show(a);
		printf(" (%s%s)\n", verdict(!strcmp(a, b)), r == a ? "" : ", does not return dest");
		free(a);
		free(b);
	}
	return (0);
}
