#include "../driver.h"

char	*ft_strcat(char *dest, char *src);

/* pairs: dest src */
int	main(int argc, char **argv)
{
	INPUTS("Hello, ", "world", "", "abc", "abc", "");
	for (int i = 0; i + 1 < n_in; i += 2)
	{
		size_t	len = strlen(in[i]) + strlen(in[i + 1]) + 1;
		char	*a = malloc(len), *b = malloc(len);
		char	*r;

		strcpy(a, in[i]);
		strcpy(b, in[i]);
		r = ft_strcat(a, in[i + 1]);
		strcat(b, in[i + 1]);
		show(a);
		printf(" (%s%s)\n", verdict(!strcmp(a, b)), r == a ? "" : ", does not return dest");
		free(a);
		free(b);
	}
	return (0);
}
